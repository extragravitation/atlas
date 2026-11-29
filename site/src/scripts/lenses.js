// The two lenses ruled in D-126: the assumption envelope (rule 1) and the systematics lens
// (rules 2 and 3). Every number here is computed from the payloads at view time; every
// parameter is the one D-126 fixes, and changing one needs a new decision.
import { adjusted } from './model.js';

const lg = (v) => (typeof v === 'number' && v > 0 && isFinite(v) ? Math.log10(v) : null);
const median = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
// Linear-interpolation quantile (the usual definition; numpy's default).
function quantile(sorted, p) { const h = (sorted.length - 1) * p, lo = Math.floor(h), hi = Math.ceil(h); return sorted[lo] + (sorted[hi] - sorted[lo]) * (h - lo); }

// ---------- Assumption envelope (D-126 rule 1) ----------
const ENV = { wideBin: 0.25, narrowBin: 0.4, bigN: 200, minBig: 8, minSmall: 4 };
export const ENV_PARAMS = ENV;

function runningMedian(xs, ys, step, nmin) {
  const x0 = Math.floor(Math.min(...xs) * 4) / 4, x1 = Math.max(...xs), out = [];
  for (let a = x0; a < x1 + 1e-9; a += step) {
    const b = a + step, sel = [];
    for (let i = 0; i < xs.length; i++) if (xs[i] >= a && xs[i] < b) sel.push(ys[i]);
    if (sel.length >= nmin) out.push([(a + b) / 2, median(sel)]);
  }
  return out;
}
function interp(curve, x) {
  if (x <= curve[0][0]) return curve[0][1];
  for (let i = 1; i < curve.length; i++) if (x <= curve[i][0]) { const [xa, ya] = curve[i - 1], [xb, yb] = curve[i]; return ya + (yb - ya) * (x - xa) / (xb - xa); }
  return curve[curve.length - 1][1];
}

let envCache = null;
// Per dataset: segments (min end, max end) in (log g_bar, log g_obs/g_bar), three running medians,
// the two summary numbers, and how many points were left out. Independent of the reader's sliders:
// the envelope is always the published ranges around the sources' defaults.
export function envelope(D) {
  if (envCache) return envCache;
  envCache = D.datasets.map((d) => {
    const dsA = d.sliders.filter((a) => a.scope === 'dataset');
    if (!dsA.length) return { none: true };
    const at = (end) => Object.fromEntries(d.sliders.map((a) => [a.id, a.scope === 'dataset' ? (end === 'min' ? a.min : end === 'max' ? a.max : a.default) : a.default]));
    const oMin = at('min'), oMax = at('max'), oDef = at('def');
    const seg = new Array(d.rows.length).fill(null), pts = { def: [[], []], min: [[], []], max: [[], []] }, spans = [];
    let dropped = 0;
    d.rows.forEach((r, i) => {
      const q0 = adjusted(d, r, oDef), qa = adjusted(d, r, oMin), qb = adjusted(d, r, oMax);
      const v = [q0, qa, qb].map((q) => [lg(q.g_bar), lg(q.g_obs)]);
      if (v[0][0] === null || v[0][1] === null) return; // not on the chart at defaults either (the map's own note counts these)
      if (v.some(([b, o]) => b === null || o === null)) { dropped++; return; }
      const [d0, da, db] = v.map(([b, o]) => [b, o - b]);
      seg[i] = [da[0], da[1], db[0], db[1]];
      spans.push(Math.abs(db[1] - da[1]));
      for (const [k, p] of [['def', d0], ['min', da], ['max', db]]) { pts[k][0].push(p[0]); pts[k][1].push(p[1]); }
    });
    const n = spans.length, step = n >= ENV.bigN ? ENV.wideBin : ENV.narrowBin, nmin = n >= ENV.bigN ? ENV.minBig : ENV.minSmall;
    const med = {}; for (const k of ['def', 'min', 'max']) med[k] = n ? runningMedian(pts[k][0], pts[k][1], step, nmin) : [];
    let shift = null;
    if (med.min.length > 1 && med.max.length > 1) {
      const lo = Math.max(med.min[0][0], med.max[0][0]), hi = Math.min(med.min[med.min.length - 1][0], med.max[med.max.length - 1][0]);
      if (hi > lo) { const diffs = []; for (let j = 0; j < 40; j++) { const x = lo + (hi - lo) * j / 39; diffs.push(Math.abs(interp(med.max, x) - interp(med.min, x))); } shift = median(diffs); }
    }
    return { none: false, seg, med, span: n ? median(spans) : null, shift, dropped, n, step, nmin, ids: dsA.map((a) => a.id), minIsDef: dsA.every((a) => a.min === a.default), maxIsDef: dsA.every((a) => a.max === a.default) };
  });
  return envCache;
}

// ---------- Systematics lens (D-126 rules 2 and 3) ----------
export const SYS = { window: 0.1, minSystems: 20, minNumeric: 20, minGroup: 5, boot: 2000, seed: 1 };

// The property rule (D-126 rule 3), applied to what each source records per system. Listed in the
// order of the source's table. The thresholds (20 values; two groups of 5) are applied in code
// below, so a property appears or not by rule, never by choice. Excluded, with the rule's reason:
// identifiers and free text (names, reference codes, notes), the Atlas's own flags and status, and
// values the Atlas computes. SPARC's V_flat is excluded as a quantity derived from the same rotation
// curve as g_obs (D-126 amendment, rule 3a). A property every system shares a single value of
// (a dataset with one distance method, say) fails the two-group threshold.
const P = (key, t, p, kind, get, log) => ({ key, t, p, kind, get, log: !!log });
const prop = (k) => (s) => { const v = s.properties && s.properties[k]; return v === undefined ? null : v; };
const num = (f) => (s) => { const v = f(s); return typeof v === 'number' && isFinite(v) ? v : (typeof v === 'string' && v.trim() !== '' && isFinite(+v) ? +v : null); };
const PROPS = {
  'aeg-d-sparc': [
    P('class', 'Hubble type', 'Galaxy shape (Hubble type)', 'cat', (s) => { const m = /T=(\d+)/.exec(s.class_in_source || ''); return m ? 'T=' + m[1] : null; }),
    P('dist', 'Distance (Mpc)', 'Distance (Mpc)', 'num', num((s) => s.distance_mpc), true),
    P('dmeth', 'Distance method', 'How the distance was measured', 'cat', (s) => s.distance_method ? s.distance_method.replace(/ \(.*$/, '') : null),
    P('incl', 'Inclination (°)', 'Tilt of the disc (°)', 'num', num((s) => s.inclination_deg)),
    P('q', 'Quality flag Q (1 high, 3 low)', 'Source’s quality rating (1 best, 3 lowest)', 'cat', (s) => { const v = prop('quality_flag_Q')(s); return v === null ? null : String(v); }),
    P('lum', 'Luminosity at 3.6 µm (10⁹ L☉)', 'Brightness (10⁹ Suns)', 'num', num(prop('luminosity_3p6_1e9_solLum')), true),
    P('reff', 'Effective radius (kpc)', 'Half-light size (kpc)', 'num', num(prop('r_eff_kpc')), true),
    P('sbeff', 'Effective surface brightness (L☉ pc⁻²)', 'Surface brightness (Suns per pc²)', 'num', num(prop('sb_eff_solLum_per_pc2')), true),
    P('rdisk', 'Disc scale length (kpc)', 'Disc size (kpc)', 'num', num(prop('r_disk_kpc')), true),
    P('sbdisk', 'Disc central surface brightness (L☉ pc⁻²)', 'Disc brightness at the centre (Suns per pc²)', 'num', num(prop('sb_disk_solLum_per_pc2')), true),
    P('mhi', 'HI mass (10⁹ M☉)', 'Gas mass (10⁹ Suns)', 'num', num(prop('m_hi_1e9_solMass')), true),
    P('rhi', 'HI radius (kpc)', 'Gas disc size (kpc)', 'num', num(prop('r_hi_kpc')), true),
  ],
  'aeg-d-dwarfs': [
    P('dist', 'Distance (Mpc)', 'Distance (Mpc)', 'num', num((s) => s.distance_mpc), true),
    P('dmeth', 'Distance method', 'How the distance was measured', 'cat', (s) => s.distance_method || null),
  ],
  'aeg-d-gc-baumgardt': [
    P('dist', 'Distance (kpc)', 'Distance (kpc)', 'num', num((s) => (s.distance_mpc ? s.distance_mpc * 1000 : null)), true),
    P('dmeth', 'Distance method', 'How the distance was measured', 'cat', (s) => s.distance_method || null),
    P('feh', 'Metallicity [Fe/H]', 'Metal content [Fe/H]', 'num', num((s) => s.metallicity_feh)),
    P('ebv', 'Reddening E(B−V) (mag)', 'Dust reddening (mag)', 'num', num((s) => s.x_gc_baumgardt_ebv_mag)),
    P('rh', 'Half-light radius r_h (pc)', 'Half-light size (pc)', 'num', num(prop('r_h_pc')), true),
    P('core', 'Core-collapse flag (Harris)', 'Core flag in the Harris catalogue', 'cat', (s) => { const v = prop('harris_core_flag')(s); return v === 'c' ? 'c (core-collapsed)' : v === 'c:' ? 'c: (possibly core-collapsed)' : v === null || v === '' ? 'no flag' : String(v); }),
  ],
  'aeg-d-strong-lensing': [
    P('class', 'Class in source', 'Type as the source gives it', 'cat', (s) => s.class_in_source || null),
    P('zl', 'Lens redshift z_l', 'Distance of the lens (redshift)', 'num', null),
    P('zs', 'Source redshift z_s', 'Distance of the light source (redshift)', 'num', null),
  ],
};

// Lens redshifts live on the rows (x_strong_lensing_z_l/z_s); every row of a system carries the same.
function sysValue(d, p, s) {
  if (p.get) return p.get(s);
  const r = d.rows[s.rows[0]]; const v = r && r[p.key === 'zl' ? 'x_strong_lensing_z_l' : 'x_strong_lensing_z_s'];
  return v === null || v === undefined || v === '' || !isFinite(+v) ? null : +v;
}

export function sysDatasets(D) {
  return D.datasets.filter((d) => d.systems && PROPS[d.name] && sysOffsets(d).size >= SYS.minSystems && sysProps(d).length);
}

const offCache = new Map();
// One value per system: the median, over its points, of log(g_obs/g_bar) minus the median of the
// same dataset's points within ±0.1 dex in log g_bar. Sources' defaults; upper limits are not
// values and take no part.
export function sysOffsets(d) {
  if (offCache.has(d.key)) return offCache.get(d.key);
  const pts = [];
  d.rows.forEach((r) => { if (r.limit === 'upper' || !r.system_id) return; const b = lg(r.g_bar), o = lg(r.g_obs); if (b === null || o === null) return; pts.push([b, o - b, r.system_id]); });
  const byX = [...pts].sort((a, b) => a[0] - b[0]), xs = byX.map((p) => p[0]);
  const lower = (x) => { let lo = 0, hi = xs.length; while (lo < hi) { const m = (lo + hi) >> 1; if (xs[m] < x) lo = m + 1; else hi = m; } return lo; };
  const per = new Map();
  for (const [x, y, sid] of pts) {
    const a = lower(x - SYS.window - 1e-12), win = [];
    for (let j = a; j < xs.length && xs[j] <= x + SYS.window + 1e-12; j++) win.push(byX[j][1]);
    if (!per.has(sid)) per.set(sid, []);
    per.get(sid).push(y - median(win));
  }
  const out = new Map(); for (const [sid, v] of per) out.set(sid, median(v));
  offCache.set(d.key, out); return out;
}

export function sysProps(d) {
  const off = sysOffsets(d), list = PROPS[d.name] || [], out = [];
  for (const p of list) {
    const vals = []; for (const s of d.systems) if (off.has(s.system_id)) { const v = sysValue(d, p, s); if (v !== null && v !== undefined) vals.push(v); }
    if (p.kind === 'num') { if (vals.length >= SYS.minNumeric) out.push(p); }
    else { const c = {}; vals.forEach((v) => (c[v] = (c[v] || 0) + 1)); if (Object.values(c).filter((n) => n >= SYS.minGroup).length >= 2) out.push(p); }
  }
  return out;
}

// Seeded generator (mulberry32), so every reader sees the same intervals.
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function bootCI(f, arrs, R) {
  const N = arrs[0].length, out = [];
  for (let b = 0; b < SYS.boot; b++) { const idx = Array.from({ length: N }, () => Math.floor(R() * N)); out.push(f(...arrs.map((a) => idx.map((i) => a[i])))); }
  const s = out.filter((v) => isFinite(v)).sort((x, y) => x - y);
  return [quantile(s, 0.025), quantile(s, 0.975)];
}
function ranks(a) { const o = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]), r = new Array(a.length); for (let i = 0; i < o.length;) { let j = i; while (j + 1 < o.length && o[j + 1][0] === o[i][0]) j++; for (let k = i; k <= j; k++) r[o[k][1]] = (i + j) / 2 + 1; i = j + 1; } return r; }
function spearman(x, y) { const rx = ranks(x), ry = ranks(y), n = x.length, mx = rx.reduce((s, v) => s + v, 0) / n, my = ry.reduce((s, v) => s + v, 0) / n; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (rx[i] - mx) * (ry[i] - my); sxx += (rx[i] - mx) ** 2; syy += (ry[i] - my) ** 2; } return sxy / Math.sqrt(sxx * syy); }

const statCache = new Map();
export function sysStats(d, p) {
  const ck = d.key + '|' + p.key; if (statCache.has(ck)) return statCache.get(ck);
  const off = sysOffsets(d), R = rng(SYS.seed), pts = [];
  for (const s of d.systems) if (off.has(s.system_id)) { const v = sysValue(d, p, s); if (v !== null && v !== undefined) pts.push({ s, x: v, y: off.get(s.system_id) }); }
  let res;
  if (p.kind === 'num') {
    const X = pts.map((q) => (p.log ? (q.x > 0 ? Math.log10(q.x) : NaN) : q.x)), keep = X.map((v) => isFinite(v));
    const P2 = pts.filter((_, i) => keep[i]), x = X.filter((_, i) => keep[i]), y = P2.map((q) => q.y);
    const sx = [...x].sort((a, b) => a - b), edges = [0, 0.2, 0.4, 0.6, 0.8, 1].map((q) => quantile(sx, q)), bins = [];
    for (let i = 0; i < 5; i++) { const yy = [], xx = []; x.forEach((v, j) => { if (v >= edges[i] && (i === 4 ? v <= edges[5] : v < edges[i + 1])) { xx.push(v); yy.push(y[j]); } }); if (yy.length) bins.push({ x: median(xx), med: median(yy), ci: bootCI(median, [yy], R), n: yy.length }); }
    const rho = spearman(x, y), rci = bootCI(spearman, [x, y], R);
    res = { kind: 'num', pts: P2.map((q, i) => ({ ...q, px: x[i] })), bins, rho, rci, n: x.length };
  } else {
    const groups = {}; pts.forEach((q) => { (groups[q.x] = groups[q.x] || []).push(q); });
    const order = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length || (a < b ? -1 : 1));
    const ref = order[0], yr = groups[ref].map((q) => q.y);
    const g = order.map((k) => {
      const yy = groups[k].map((q) => q.y), big = yy.length >= SYS.minGroup;
      const out = { key: k, n: yy.length, med: median(yy), ci: big ? bootCI(median, [yy], R) : null };
      if (k !== ref && big) { const ds = []; for (let b = 0; b < SYS.boot; b++) { const A = yy.map(() => yy[Math.floor(R() * yy.length)]), B = yr.map(() => yr[Math.floor(R() * yr.length)]); ds.push(median(A) - median(B)); } ds.sort((a, b) => a - b); out.diff = median(yy) - median(yr); out.dci = [quantile(ds, 0.025), quantile(ds, 0.975)]; }
      return out;
    });
    res = { kind: 'cat', pts: pts.map((q) => ({ ...q, gi: order.indexOf(q.x) })), groups: g, ref, n: pts.length };
  }
  statCache.set(ck, res); return res;
}

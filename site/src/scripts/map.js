// The map (population level): g_obs against g_bar with the line g_obs = g_bar (D-012), display
// controls of D-027, no fitted relation (D-026). Every value comes from the package tables,
// adjusted only by the registry formulas for the assumptions the reader has changed.
import { loadData, adjusted, anyChange, ringed } from './model.js';
import { state, set, onChange } from './state.js';
import { css, plain } from './ui.js';
import { setup, axes, sci, showTip, niceStep, cmap } from './draw.js';
import { wireSliders } from './sliders.js';
import { envelope, ENV_PARAMS, sysDatasets, sysProps, sysStats, SYS } from './lenses.js';

const BASE = document.documentElement.dataset.base || '/';
const $ = (id) => document.getElementById(id);
const COLOR = { 'aeg-d-sparc': '--sparc', 'aeg-d-gc-baumgardt': '--gc', 'aeg-d-dwarfs': '--dw', 'aeg-d-strong-lensing': '--sl', 'aeg-d-xcop': '--xcop', 'aeg-d-kids1000-rar': '--kids' };
const LBL = JSON.parse($('map-labels').textContent);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let D = null, hits = [], hover = null, cache = null, geom = null, brush = null;

const lg = (v) => (v > 0 ? Math.log10(v) : null);
// Lenses (D-030): the same measurements in different framings. Spherical-equivalent enclosed mass
// M(<r) = g r² / G (in M☉, with the IAU nominal G M☉); equivalent circular speed V = √(g r).
const GM_SUN = 1.3271244e20, KPC = 3.0856775814913673e19;
const massOf = (g, r) => (g > 0 && r > 0 ? (g * (r * KPC) ** 2) / GM_SUN : null);
const speedOf = (g, r) => (g > 0 && r > 0 ? Math.sqrt(g * r * KPC) / 1000 : null);
const RADIAL = ['rad', 'mass', 'speed'];
// Colour by a source property (systematics checks, D-033). Values exactly as the source gives them;
// measurements without the property are drawn faint grey and counted in the key.
const sysOf = (d, r) => (r.system_id && d.sysById ? d.sysById[r.system_id] : null);
const PROPS = {
  incl: { label: 'Inclination (°)', kind: 'cont', get: (d, r) => sysOf(d, r)?.inclination_deg ?? null, lo: 0, hi: 90, fmt: (v) => v.toFixed(0) + '°' },
  dist: { label: 'Distance (Mpc, log scale)', kind: 'cont', log: true, get: (d, r) => sysOf(d, r)?.distance_mpc ?? null, lo: 0, hi: Math.log10(150), fmt: (v) => (v < 10 ? v.toFixed(1) : Math.round(v)) + ' Mpc' },
  z: { label: 'Redshift', kind: 'cont', get: (d, r) => sysOf(d, r)?.properties?.redshift ?? null, lo: 0, hi: 0.12, fmt: (v) => v.toFixed(3) },
  rext: { label: 'Outermost measured radius of the system (kpc, log scale)', kind: 'cont', log: true, get: (d, r) => { const s = sysOf(d, r); if (!s) return null; if (s._rext === undefined) s._rext = Math.max(...s.rows.map((i) => d.rows[i].r_kpc || 0)) || null; return s._rext; }, lo: Math.log10(0.3), hi: Math.log10(3000), fmt: (v) => (v < 10 ? v.toFixed(1) : Math.round(v)) + ' kpc' },
  dmethod: { label: 'Distance method', kind: 'cat', get: (d, r) => sysOf(d, r)?.distance_method ?? null },
  q: { label: 'Source quality flag Q (1 high, 3 low)', kind: 'cat', get: (d, r) => { const v = sysOf(d, r)?.properties?.quality_flag_Q; return v === undefined || v === null ? null : 'Q = ' + v; } },
};
const CATS = ['--sparc', '--xcop', '--kids', '--gas', '--bulge', '--flag'];
let catIndex = {};
function propValue(d, r) { const P = PROPS[state.col]; return P ? P.get(d, r) : undefined; }
function colorFor(d, row) {
  const P = PROPS[state.col];
  if (P) {
    const v = P.get(d, row);
    if (v === null || v === undefined) return css('--muted');
    if (P.kind === 'cat') return css(CATS[(catIndex[v] ?? 0) % CATS.length]);
    const x = P.log ? Math.log10(v) : v, t = Math.max(0, Math.min(1, (x - P.lo) / (P.hi - P.lo)));
    return cmap(t * 1.5);
  }
  return state.col === 'channel' ? css(row.channel === 'lensing' ? '--kids' : '--sparc') : css(COLOR[d.name] || '--sparc');
}
function prepareCats() {
  const P = PROPS[state.col]; catIndex = {};
  if (!P || P.kind !== 'cat') return;
  const counts = {};
  D.datasets.forEach((d) => d.rows.forEach((r) => { const v = P.get(d, r); if (v !== null && v !== undefined) counts[v] = (counts[v] || 0) + 1; }));
  Object.keys(counts).sort((a, b) => counts[b] - counts[a]).forEach((k, i) => { catIndex[k] = i; });
  return counts;
}
function colorKey() {
  const P = PROPS[state.col], el = $('colkey');
  if (!P) { el.hidden = true; return; }
  let have = 0, miss = 0;
  D.datasets.forEach((d) => { if (state.hide.includes(d.key)) return; d.rows.forEach((r) => { const v = P.get(d, r); if (v === null || v === undefined) miss++; else have++; }); });
  let html = `<b>${P.label}.</b> `;
  if (P.kind === 'cat') { const counts = prepareCats(); html += Object.keys(catIndex).map((k) => `<span style="white-space:nowrap"><span class="sw" style="display:inline-block;background:var(${CATS[catIndex[k] % CATS.length]})"></span> ${k} (${counts[k]})</span>`).join(' · '); }
  else { const stops = [0, 0.5, 1].map((t) => P.lo + t * (P.hi - P.lo)).map((x) => P.fmt(P.log ? Math.pow(10, x) : x)); html += `<span class="ramp" aria-hidden="true"></span> ${stops[0]} → ${stops[1]} → ${stops[2]}`; }
  el.innerHTML = `<p style="margin:0">${html}</p><details class="more" data-more ${window.matchMedia('(max-width: 760px)').matches ? '' : 'open'}><summary>${have.toLocaleString('en')} coloured · ${miss.toLocaleString('en')} grey (no value)</summary>${have.toLocaleString('en')} measurements are coloured by this property; ${miss.toLocaleString('en')} whose source does not give it are drawn faint grey.</details>`;
  el.hidden = false;
}

// One point per system (D-043). Every point is an existing measured row, chosen by a rule; nothing is
// interpolated or extrapolated. 'outer': the row at the largest measured radius (everything within the
// measured extent). 'light': the first measured row at or beyond LIGHT_K times the source's effective
// (half-light) radius; systems whose data do not reach it, or whose source gives no such radius, are
// left out and counted. Population bins (stacked lensing) are averages, not systems, and are unchanged.
const LIGHT_K = 2;
const lightRadius = (s) => s?.properties?.r_eff_kpc ?? null;
let pickKey = null, picked = null, pickStats = null;
function computePick() {
  const key = state.pick + '|' + cacheKey;
  if (key === pickKey) return;
  pickKey = key;
  if (state.pick === 'all') { picked = null; pickStats = null; return; }
  picked = []; pickStats = { shown: 0, noRadius: 0, short: 0, systems: 0 };
  D.datasets.forEach((d, di) => {
    if (!d.systems) { picked.push(null); return; }
    const set = new Set();
    for (const s of d.systems) {
      pickStats.systems++;
      const idx = s.rows.filter((i) => d.rows[i].r_kpc > 0);
      if (!idx.length) continue;
      if (state.pick === 'outer') { let best = idx[0]; for (const i of idx) if (d.rows[i].r_kpc > d.rows[best].r_kpc) best = i; set.add(best); pickStats.shown++; continue; }
      const re = lightRadius(s);
      if (!(re > 0)) { pickStats.noRadius++; continue; }
      const target = LIGHT_K * re, ok = idx.filter((i) => d.rows[i].r_kpc >= target);
      if (!ok.length) { pickStats.short++; continue; }
      let best = ok[0]; for (const i of ok) if (d.rows[i].r_kpc < d.rows[best].r_kpc) best = i;
      set.add(best); pickStats.shown++;
    }
    picked.push(set);
  });
}

// Error on g_obs for a row: 'point' (default) keeps only what varies point to point. For SPARC that is
// the rotation-speed error, 2 e_V / V in relative terms (the package's own convention, Lelli et al.
// 2017); distance and inclination errors move a whole galaxy together and are adjusted per galaxy on its
// page. 'full' is the package's full uncertainty. Other datasets have no such split: their errors as given.
// Both sides are kept apart: the lower and upper errors are the row's own _lo and _hi columns.
// A column moved by an assumption's formula is used as moved; otherwise the released error is
// rescaled with the value it belongs to (the same relative size at the changed value).
function scaled(r, q, v, c) {
  if (r[c] === null || r[c] === undefined) return 0;
  if (q[c] !== r[c]) return q[c] ?? 0;
  return r[v] > 0 && q[v] > 0 ? q[v] * (r[c] / r[v]) : r[c];
}
function errOf(r, q) {
  // Standard 2.2.0: a package that gives point-scale columns is used directly (D-083); the velocity
  // computation below is the same quantity for SPARC v1.
  if (state.errk !== 'full' && r.g_obs_err_point_hi != null && q.g_obs > 0 && r.g_obs > 0) return [scaled(r, q, 'g_obs', 'g_obs_err_point_lo'), scaled(r, q, 'g_obs', 'g_obs_err_point_hi')];
  if (state.errk !== 'full' && r.x_sparc_e_v_obs != null && r.x_sparc_v_obs > 0) { const rel = 2 * r.x_sparc_e_v_obs / r.x_sparc_v_obs; return [q.g_obs * rel, q.g_obs * rel]; }
  return [q.g_obs_err_lo ?? 0, q.g_obs_err_hi ?? 0];
}
// Error on g_bar for a row, from the row's own g_bar error columns. 'point': the point-scale columns
// where the package has them; a package that has them but leaves a row empty gives no point-scale
// g_bar error for it (the source gives none: term g_bar_point), so no bar is drawn. A package without
// point-scale columns: its errors as given. 'full': g_bar_err_lo and g_bar_err_hi.
function errBarOf(d, r, q) {
  if (state.errk !== 'full' && 'g_bar_err_point_lo' in d.columns) return [scaled(r, q, 'g_bar', 'g_bar_err_point_lo'), scaled(r, q, 'g_bar', 'g_bar_err_point_hi')];
  return [scaled(r, q, 'g_bar', 'g_bar_err_lo'), scaled(r, q, 'g_bar', 'g_bar_err_hi')];
}
// A horizontal g_bar bar from g_bar − lo to g_bar + hi on the log axis; a lower end at or below zero
// runs to the left edge of the plot. Returns true if the bar reaches zero.
function hbar(g, X, x, y, q, lo, hi, gap, L) {
  if (!(lo > 0) && !(hi > 0)) return false;
  const a = q.g_bar - lo, open = !(a > 0), xl = open ? L : X(lg(a)), xr = X(lg(q.g_bar + hi));
  g.beginPath();
  if (xl < x - gap) { g.moveTo(xl, y); g.lineTo(x - gap, y); }
  if (xr > x + gap) { g.moveTo(x + gap, y); g.lineTo(xr, y); }
  g.stroke();
  return open;
}

let cacheKey = null;
function compute() {
  // Adjusted values for every row, recomputed only when an assumption changes (not on zoom or pan).
  const key = JSON.stringify([state.global, state.per]);
  if (key === cacheKey && cache) return;
  cacheKey = key;
  cache = D.datasets.map((d) => d.rows.map((r) => adjusted(d, r)));
}

// Data coordinates of a row in a view (before mapping to pixels); null if it cannot be placed.
function dataXY(v, q) {
  if (v === 'mass') { const mb = lg(massOf(q.g_bar, q.r_kpc)), mo = lg(massOf(q.g_obs, q.r_kpc)); return mb === null || mo === null ? null : [mb, mo]; }
  if (v === 'speed') { const x = lg(q.r_kpc), y = lg(speedOf(q.g_obs, q.r_kpc)); return x === null || y === null ? null : [x, y]; }
  const x = v === 'rad' ? lg(q.r_kpc) : lg(q.g_bar), yo = lg(q.g_obs), yb = lg(q.g_bar);
  if (x === null || yo === null || yb === null) return null;
  return [x, v === 'obs' ? yo : yo - yb];
}

// The default window of each view contains every placeable measurement at the sources' defaults
// (issue #61): the fixed frames below are widened to the data's extent, never narrowed.
let dataRange = null;
function computeDataRange() {
  dataRange = {};
  for (const v of VIEWS) {
    if (v === 'sys') continue;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    D.datasets.forEach((d) => { if (RADIAL.includes(v) && !d.systems) return; d.rows.forEach((r) => { const p = dataXY(v, r); if (!p) return; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
    dataRange[v] = { x: [x0, x1], y: [y0, y1] };
  }
}
function ranges() {
  const f = envFit(); if (f) return f;
  const b = baseRanges(), e = dataRange && dataRange[state.view];
  if (!e || !isFinite(e.x[0])) return b;
  const pad = 0.15, lo = (a, m) => Math.min(a, Math.floor((m - pad) * 2) / 2), hi = (a, m) => Math.max(a, Math.ceil((m + pad) * 2) / 2);
  const out = { ...b, x: [lo(b.x[0], e.x[0]), hi(b.x[1], e.x[1])], y: [lo(b.y[0], e.y[0]), hi(b.y[1], e.y[1])] };
  if (b.equal) { const l = Math.min(out.x[0], out.y[0]), h = Math.max(out.x[1], out.y[1]); out.x = [l, h]; out.y = [l, h]; }
  return out;
}
// Envelope focused on one dataset: axes fitted to that dataset's lines and points (both range ends).
function envFit() {
  if (state.view !== 'env' || !state.envf || !D) return null;
  const di = D.datasets.findIndex((d) => d.key === state.envf); if (di < 0 || state.hide.includes(state.envf)) return null;
  const e = envelope(D)[di]; if (!e || e.none) return null;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const add = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  e.seg.forEach((sg) => { if (sg) { add(sg[0], sg[1]); add(sg[2], sg[3]); } });
  D.datasets[di].rows.forEach((r) => { const p = dataXY('env', r); if (p) add(p[0], p[1]); });
  if (!isFinite(x0)) return null;
  const pad = 0.15, lo = (m) => Math.floor((m - pad) * 4) / 4, hi = (m) => Math.ceil((m + pad) * 4) / 4;
  return { x: [lo(x0), hi(x1)], y: [Math.min(lo(y0), -0.25), Math.max(hi(y1), 0.25)] };
}
function baseRanges() {
  if (state.view === 'obs') return { x: [-15, -7.5], y: [-13.5, -7.5], equal: true };
  if (state.view === 'ratio' || state.view === 'env') return { x: [-15, -7.5], y: [-0.5, 2.0] };
  if (state.view === 'mass') return { x: [5, 15.5], y: [5, 15.5], equal: true };
  if (state.view === 'speed') return { x: [-1.2, 3.5], y: [0.5, 3.5] };
  return { x: [-1.2, 3.5], y: [-0.5, 2.0] };
}
const VIEWS = ['obs', 'ratio', 'mass', 'rad', 'speed', 'env', 'sys'];

// Zoom (reader's choice, kept in the address as z=x0,x1,y0,y1): the plotted window only; it never
// changes which measurements exist or their values.
function view() {
  const base = ranges(), z = state.zoom;
  if (!z) return { base, rg: base, zoomed: false };
  const cl = (a, lo, hi) => Math.min(hi, Math.max(lo, a));
  const x0 = cl(z[0], base.x[0], base.x[1]), x1 = cl(z[1], base.x[0], base.x[1]), y0 = cl(z[2], base.y[0], base.y[1]), y1 = cl(z[3], base.y[0], base.y[1]);
  if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3) return { base, rg: base, zoomed: false };
  if (base.equal) { // keep one unit the same length on both axes, so slopes read true
    const w = Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    return { base, rg: { x: [cx - w / 2, cx + w / 2], y: [cy - w / 2, cy + w / 2] }, zoomed: true };
  }
  return { base, rg: { x: [x0, x1], y: [y0, y1] }, zoomed: true };
}

// Lens change: the same measurements glide from their places in the old lens to the new one
// (about half a second; none if the reader asks for reduced motion). Only positions move.
let lastLens = null, anim = null;
const reduceMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw() {
  const box = $('figbox'), fig = $('fig'), W = box.clientWidth, narrow = W < 560, { base, rg, zoomed } = view();
  // In Explore (phone), the chart must fit a fixed height: the plot is scaled down to fit, keeping its aspect.
  const maxH = parseFloat(box.dataset.maxh) || Infinity;
  let L = 58; const R = 14, T = 12, B = state.view === 'sys' ? 66 : 46, aspect = base.equal ? (base.y[1] - base.y[0]) / (base.x[1] - base.x[0]) : 0.62;
  let pw = W - L - R, ph = pw * aspect;
  if (ph + T + B > maxH) { ph = Math.max(120, maxH - T - B); pw = ph / aspect; const zc = document.body.classList.contains('explore') ? 64 : 0; if (pw > W - 58 - R - zc) { pw = W - 58 - R - zc; ph = pw * aspect; } L = 58 + Math.max(0, (W - 58 - R - zc - pw) / 2); }
  geom = { L, T, pw, ph, rg, base };
  const g = setup(fig, W, Math.round(ph + T + B));
  const P = plain();
  if (!VIEWS.includes(state.view)) state.view = 'obs';
  const v = state.view, n = narrow ? 's' : '';
  document.body.dataset.lens = v; lensControls(v);
  if (v === 'sys') { drawSys(g, W, L, T, pw, ph, narrow, P); return; }
  const xl = v === 'mass' ? LBL['xm' + n][+P] : RADIAL.includes(v) ? LBL.xr[+P] : (narrow ? LBL.xs[+P] : LBL.x[+P]);
  const yl = v === 'obs' ? (narrow ? LBL.ys[+P] : LBL.y[+P]) : v === 'mass' ? LBL['ym' + n][+P] : v === 'speed' ? LBL['yv' + n][+P] : (narrow ? LBL.yxs[+P] : LBL.yx[+P]);
  const fitted = !zoomed && v === 'env' && !!envFit();
  const xs = zoomed || fitted ? niceStep(rg.x[1] - rg.x[0]) : (pw < 300 && rg.x[1] - rg.x[0] > 6 ? 2 : 1), ys = zoomed || fitted ? niceStep(rg.y[1] - rg.y[0]) : (v === 'obs' || v === 'mass' ? (ph < 260 && rg.y[1] - rg.y[0] > 6 ? 2 : 1) : (ph < 260 ? 1 : 0.5));
  const { X, Y } = axes(g, W, L, T, pw, ph, rg, xl, yl, xs, ys, zoomed || fitted ? null : (v === 'obs' || v === 'mass' ? 0 : 1));
  const ink = css('--ink'), alpha = parseFloat(css('--ptAlpha')) || 0.4, moved = anyChange(D.datasets);
  g.save(); g.beginPath(); g.rect(L, T, pw, ph); g.clip();
  if (v === 'env') { g.setLineDash([]); g.strokeStyle = css('--muted'); g.lineWidth = 1.2; } else { g.setLineDash([6, 4]); g.strokeStyle = ink; g.lineWidth = 1.1; } g.beginPath();
  if (v === 'obs' || v === 'mass') { g.moveTo(X(base.x[0]), Y(base.x[0])); g.lineTo(X(base.x[1]), Y(base.x[1])); } else if (v !== 'speed') { g.moveTo(L, Y(0)); g.lineTo(L + pw, Y(0)); }
  g.stroke(); g.setLineDash([]);
  g.font = 'italic 13px ' + css('--serif'); g.fillStyle = ink;
  if (zoomed) { /* the line's label is placed for the full view only */ }
  else if (v === 'obs') { const lx = narrow ? -12.4 : -12.7; g.save(); g.translate(X(lx), Y(lx) + 14); g.rotate(Math.atan2(Y(-10) - Y(-11), X(-10) - X(-11))); g.textAlign = 'center'; g.fillText(narrow ? LBL.zero[+P] : LBL.line[+P], 0, 0); g.restore(); }
  else if (v === 'mass') { const lx = 7.2; g.save(); g.translate(X(lx), Y(lx) + 14); g.rotate(Math.atan2(Y(9) - Y(8), X(9) - X(8))); g.textAlign = 'center'; g.fillText(LBL.zerom[+P], 0, 0); g.restore(); }
  else if (v !== 'speed') { g.textAlign = 'left'; g.save(); g.strokeStyle = css('--bg'); g.lineWidth = 4; g.lineJoin = 'round'; g.strokeText(LBL.zero[+P], L + 8, Y(0) + 16); g.restore(); g.fillText(LBL.zero[+P], L + 8, Y(0) + 16); }
  hits = []; let nNeg = 0, nOpen = 0, nOpenX = 0;
  const fkey = v === 'env' ? state.envf || '' : '';
  if (lastLens && (lastLens.v !== v || lastLens.f !== fkey) && !reduceMotion()) anim = { from: lastLens, t0: performance.now() };
  lastLens = { v, f: fkey, L, T, pw, ph, rg: { x: [...rg.x], y: [...rg.y] } };
  let k = 1;
  if (anim) { k = Math.min(1, (performance.now() - anim.t0) / 520); if (k >= 1) anim = null; else requestAnimationFrame(draw); }
  const ease = k < 1 ? 1 - Math.pow(1 - k, 3) : 1, from = anim && anim.from;
  const pos = (q) => {
    const p = dataXY(v, q); if (!p) return null;
    const xy = [X(p[0]), Y(p[1])];
    if (!from) return xy;
    const o = dataXY(from.v, q); if (!o) return xy;
    const ox = from.L + (o[0] - from.rg.x[0]) / (from.rg.x[1] - from.rg.x[0]) * from.pw, oy = from.T + from.ph - (o[1] - from.rg.y[0]) / (from.rg.y[1] - from.rg.y[0]) * from.ph;
    return [ox + (xy[0] - ox) * ease, oy + (xy[1] - oy) * ease];
  };
  let nOut = 0;
  const posDef = (r) => pos(r);
  // While an assumption slider is being dragged: every changed point's place at the sources'
  // defaults, faint, so the reader sees exactly what moves and by how much.
  if (moved && document.body.dataset.sliding) {
    g.fillStyle = css('--muted'); g.globalAlpha = 0.28;
    D.datasets.forEach((d, di) => {
      if (state.hide.includes(d.key) || (RADIAL.includes(v) && !d.systems)) return;
      const only = picked && picked[di];
      d.rows.forEach((r, i) => { if (only && !only.has(i)) return; if (cache[di][i] === r) return; const xy = posDef(r); if (xy) { g.beginPath(); g.arc(xy[0], xy[1], 1.6, 0, 6.2832); g.fill(); } });
    });
    g.globalAlpha = 1;
  }
  // Assumption envelope (D-126 rule 1): each measurement's line from all dataset-wide assumptions at
  // their registered minimum to all at their maximum, drawn under the points.
  const ENVD = v === 'env' ? envelope(D) : null;
  envFocus = ENVD && state.envf && D.datasets.some((d, di) => d.key === state.envf && !state.hide.includes(d.key) && !ENVD[di].none) ? state.envf : null;
  if (ENVD) {
    g.lineWidth = envFocus ? 0.9 : 0.7;
    D.datasets.forEach((d, di) => {
      const e = ENVD[di]; if (state.hide.includes(d.key) || e.none || (envFocus && d.key !== envFocus)) return;
      const only = picked && picked[di]; g.strokeStyle = colorFor(d, d.rows[0]); g.globalAlpha = envFocus ? 0.32 : 0.22; g.beginPath();
      e.seg.forEach((sg, i) => { if (!sg || (only && !only.has(i))) return; g.moveTo(X(sg[0]), Y(sg[1])); g.lineTo(X(sg[2]), Y(sg[3])); });
      g.stroke(); g.globalAlpha = 1;
    });
  }
  D.datasets.forEach((d, di) => {
    if (state.hide.includes(d.key)) return;
    if (envFocus && d.key !== envFocus) {
      // Envelope focus: the other datasets stay as faint grey context, without lines or medians.
      g.fillStyle = css('--muted'); g.globalAlpha = 0.09; const only = picked && picked[di];
      d.rows.forEach((r, i) => { if (only && !only.has(i)) return; const xy = pos(cache[di][i]); if (xy) g.fillRect(xy[0] - 1.2, xy[1] - 1.2, 2.4, 2.4); });
      g.globalAlpha = 1; return;
    }
    const pop = !d.systems;
    if (RADIAL.includes(v) && pop) return; // population bins have no radius
    const col = (r) => colorFor(d, r);
    // tracks
    if (state.marks !== 'points' && !pop && state.pick === 'all') {
      g.lineWidth = 0.9; g.globalAlpha = d.name === 'aeg-d-xcop' ? 0.8 : 0.4;
      for (const s of d.systems) { g.strokeStyle = col(d.rows[s.rows[0]]); g.beginPath(); let st = false; for (const i of s.rows) { const xy = pos(cache[di][i]); if (!xy) { st = false; continue; } if (st) g.lineTo(xy[0], xy[1]); else { g.moveTo(xy[0], xy[1]); st = true; } } g.stroke(); }
      g.globalAlpha = 1;
    }
    const only = picked && picked[di];
    d.rows.forEach((r, i) => {
      if (only && !only.has(i)) return;
      const q = cache[di][i], xy = pos(q);
      if (!xy) { if (!(q.g_bar > 0) && v !== 'speed') nNeg++; return; }
      const c = col(r), shape = r.method_class;
      if (xy[0] < L - 0.5 || xy[0] > L + pw + 0.5 || xy[1] < T - 0.5 || xy[1] > T + ph + 0.5) {
        // Outside the window (zoomed, or moved by an assumption): a small marker on the edge, counted.
        nOut++; if (zoomed) return; // zoomed: counted only (the reader chose the window)
        const ex = Math.min(L + pw - 3, Math.max(L + 3, xy[0])), ey = Math.min(T + ph - 3, Math.max(T + 3, xy[1]));
        g.fillStyle = c; g.globalAlpha = 0.55; g.beginPath(); g.moveTo(ex, ey - 3); g.lineTo(ex + 3, ey); g.lineTo(ex, ey + 3); g.lineTo(ex - 3, ey); g.closePath(); g.fill(); g.globalAlpha = 1;
        return;
      }
      const [x, y] = xy;
      if (moved && state.arrows !== false && q !== r) {
        const xy0 = posDef(r);
        if (xy0) { const dx = x - xy0[0], dy = y - xy0[1], len = Math.hypot(dx, dy); if (len > 1.2) { g.strokeStyle = css('--range'); g.globalAlpha = 0.3; g.lineWidth = 0.6; g.beginPath(); g.moveTo(xy0[0], xy0[1]); g.lineTo(x, y); const a = Math.atan2(dy, dx), h = Math.min(4, len * 0.5); g.lineTo(x - h * Math.cos(a - 0.5), y - h * Math.sin(a - 0.5)); g.moveTo(x, y); g.lineTo(x - h * Math.cos(a + 0.5), y - h * Math.sin(a + 0.5)); g.stroke(); g.globalAlpha = 1; } }
      }
      if (r.r_kind === 'projected') {
        // Projected value (strong lensing: both masses inside the cylinder of radius R_E, D-064 item 3): a ring with a
        // centre dot, read as a lens galaxy inside its Einstein ring. A plain thin ring means "flagged" everywhere on
        // the map, so the dot keeps the two apart. One value per system, never joined to another point.
        const rad = state.pick === 'all' ? 4.6 : 5.2, dim = PROPS[state.col] && (propValue(d, r) === null || propValue(d, r) === undefined);
        if (state.err && state.view === 'obs') {
          const [elo, ehi] = errOf(r, q);
          g.strokeStyle = c; g.globalAlpha = dim ? 0.2 : 0.75; g.lineWidth = 0.9;
          if (elo || ehi) {
            const lo = q.g_obs - elo, open = !(lo > 0), yb = open ? T + ph : Y(lg(lo)), yt = Y(lg(q.g_obs + ehi));
            g.beginPath();
            if (yb > y + rad) { g.moveTo(x, yb); g.lineTo(x, y + rad); }
            if (yt < y - rad) { g.moveTo(x, y - rad); g.lineTo(x, yt); }
            g.stroke();
            if (open) nOpen++;
          }
          const [blo, bhi] = errBarOf(d, r, q);
          if (hbar(g, X, x, y, q, blo, bhi, rad, L)) nOpenX++;
          g.globalAlpha = 1;
        }
        g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 1.9; g.globalAlpha = dim ? 0.25 : 0.95; g.beginPath(); g.arc(x, y, rad, 0, 6.2832); g.stroke();
        g.beginPath(); g.arc(x, y, 2, 0, 6.2832); g.fill(); g.globalAlpha = 1;
        // Flagged lens: the flag ring outside the lens ring, a clear gap between them.
        if (ringed(r.flags)) { g.strokeStyle = css('--flag'); g.lineWidth = 1.1; g.beginPath(); g.arc(x, y, rad + 3.2, 0, 6.2832); g.stroke(); }
        if (r.system_id && state.per[r.system_id]) { g.strokeStyle = css('--range'); g.lineWidth = 1; g.strokeRect(x - rad - 1.5, y - rad - 1.5, 2 * rad + 3, 2 * rad + 3); }
        if (x >= L && x <= L + pw && y >= T && y <= T + ph) hits.push({ x, y, d, r, q });
        return;
      }
      if (r.limit === 'upper') {
        // Upper limit on g_obs (the source's dispersion is a limit): an open marker with a downward arrow, no g_obs
        // error bar. The g_bar error is still drawn: g_bar is a value, not a limit.
        if (state.err && state.view === 'obs') { const [blo, bhi] = errBarOf(d, r, q); g.strokeStyle = c; g.globalAlpha = 0.45; g.lineWidth = 0.6; if (hbar(g, X, x, y, q, blo, bhi, 3.6, L)) nOpenX++; g.globalAlpha = 1; }
        g.strokeStyle = c; g.lineWidth = 1.4; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 12); g.moveTo(x - 3.5, y + 8); g.lineTo(x, y + 12); g.lineTo(x + 3.5, y + 8); g.stroke();
        g.fillStyle = css('--bg'); g.beginPath(); g.arc(x, y, 3.6, 0, 6.2832); g.fill(); g.stroke(); g.globalAlpha = 1;
        if (x >= L && x <= L + pw && y >= T && y <= T + ph) hits.push({ x, y, d, r, q });
        return;
      }
      if (state.err && state.view === 'obs') {
        const [elo, ehi] = errOf(r, q), lo = q.g_obs - elo, hi = q.g_obs + ehi, open = !(lo > 0);
        const yb = open ? T + ph : Y(lg(lo)), yt = Y(lg(hi));
        g.strokeStyle = c; g.globalAlpha = pop ? 0.9 : 0.45; g.lineWidth = pop ? 0.9 : 0.6; g.beginPath(); g.moveTo(x, yb); g.lineTo(x, yt); g.stroke();
        const [blo, bhi] = errBarOf(d, r, q);
        if (hbar(g, X, x, y, q, blo, bhi, 0, L)) nOpenX++;
        if (open) { g.globalAlpha = 0.8; g.beginPath(); g.moveTo(x - 3, T + ph - 5); g.lineTo(x, T + ph); g.lineTo(x + 3, T + ph - 5); g.stroke(); nOpen++; } // reaches zero: no lower end on a log axis
        g.globalAlpha = 1;
      }
      const faint = PROPS[state.col] && (propValue(d, r) === null || propValue(d, r) === undefined);
      if (faint) { g.globalAlpha = 0.18; }
      if (shape === 'lensing') { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillStyle = css('--bg'); g.fillRect(-3, -3, 6, 6); g.strokeStyle = c; g.lineWidth = 1.3; g.strokeRect(-3, -3, 6, 6); g.restore(); }
      else if (state.marks !== 'tracks' || state.pick !== 'all') { g.fillStyle = c; g.globalAlpha = faint ? 0.15 : shape === 'hydrostatic' ? 0.8 : alpha; const rr = state.pick === 'all' ? 1.7 : 3; if (r.kind === 'system_value') { g.globalAlpha = faint ? 0.15 : 0.35; g.beginPath(); g.arc(x, y, 3.6, 0, 6.2832); g.fill(); g.globalAlpha = faint ? 0.3 : 1; g.strokeStyle = c; g.lineWidth = 1.5; g.stroke(); } else if (shape === 'kinematic') { g.beginPath(); g.arc(x, y, rr, 0, 6.2832); g.fill(); } else g.fillRect(x - rr - 0.1, y - rr - 0.1, 2 * rr + 0.2, 2 * rr + 0.2); g.globalAlpha = 1; }
      g.globalAlpha = faint ? 0.25 : 1;
      if (ringed(r.flags)) { g.strokeStyle = css('--flag'); g.lineWidth = 0.7; g.beginPath(); g.arc(x, y, 3.6, 0, 6.2832); g.stroke(); }
      g.globalAlpha = 1;
      if (r.system_id && state.per[r.system_id]) { g.strokeStyle = css('--range'); g.lineWidth = 1; g.strokeRect(x - 3.5, y - 3.5, 7, 7); }
      if (x >= L && x <= L + pw && y >= T && y <= T + ph) hits.push({ x, y, d, r, q });
    });
  });
  if (ENVD) {
    // The three running medians per dataset: sources' defaults (solid), all at minimum (dashed), all at maximum (dotted).
    D.datasets.forEach((d, di) => {
      const e = ENVD[di]; if (state.hide.includes(d.key) || e.none || (envFocus && d.key !== envFocus)) return;
      const c = envFocus ? ink : colorFor(d, d.rows[0]);
      for (const [k, dash, w] of [['def', [], 2.6], ['min', [9, 5], 2.2], ['max', [0.1, 5], 2.8]]) {
        const m = e.med[k]; if (m.length < 2) continue;
        g.setLineDash(dash); g.lineWidth = w + 2; g.strokeStyle = css('--bg'); g.globalAlpha = 0.85; g.beginPath(); m.forEach(([x, y], j) => (j ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke();
        g.lineCap = k === 'max' ? 'round' : 'butt'; g.lineWidth = w; g.strokeStyle = c; g.globalAlpha = 1; g.beginPath(); m.forEach(([x, y], j) => (j ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke(); g.lineCap = 'butt';
      }
      g.setLineDash([]);
      if (envFocus) {
        // End labels on the three medians, so the reading does not depend on the key alone.
        const lab = P ? { def: 'usual', min: 'low ends', max: 'high ends' } : { def: 'defaults', min: 'all min', max: 'all max' };
        g.font = '600 12px ' + css('--sans'); g.textAlign = 'left';
        const ends = ['def', 'min', 'max'].map((k) => { const m = e.med[k]; return m.length ? { k, x: X(m[m.length - 1][0]) + 6, y: Y(m[m.length - 1][1]) + 4 } : null; }).filter(Boolean).sort((a, b) => a.y - b.y);
        for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
        for (const t of ends) { const tw = g.measureText(lab[t.k]).width; const x = Math.min(t.x, L + pw - tw - 4); g.save(); g.strokeStyle = css('--bg'); g.lineWidth = 4; g.lineJoin = 'round'; g.strokeText(lab[t.k], x, t.y); g.restore(); g.fillStyle = ink; g.fillText(lab[t.k], x, t.y); }
      }
    });
  }
  // selected system as a highlighted track
  const sel = state.sel && D.datasets.find((d) => d.sysById && d.sysById[state.sel]);
  if (sel) {
    const di = D.datasets.indexOf(sel), s = sel.sysById[state.sel];
    const only = picked && picked[di];
    // One-per-system view: highlight only the chosen point; the full profile is in the side card.
    const rowsShown = only ? s.rows.filter((i) => only.has(i)) : s.rows;
    const pts = rowsShown.map((i) => pos(cache[di][i])).filter(Boolean);
    if (only) {
      pts.forEach((xy) => { g.strokeStyle = css('--sel'); g.lineWidth = 2; g.beginPath(); g.arc(xy[0], xy[1], 6, 0, 6.2832); g.stroke(); g.fillStyle = css('--sel'); g.beginPath(); g.arc(xy[0], xy[1], 3, 0, 6.2832); g.fill(); });
      if (pts.length) { const l = pts[0]; g.font = '600 13px ' + css('--sans'); g.textAlign = 'left'; g.fillText(s.name_in_source, l[0] + 10, l[1] + 4); }
    } else {
    g.strokeStyle = css('--sel'); g.lineWidth = 2.2; g.beginPath(); pts.forEach((xy, i) => (i ? g.lineTo(xy[0], xy[1]) : g.moveTo(xy[0], xy[1]))); g.stroke();
    g.fillStyle = css('--sel'); pts.forEach((xy) => { g.beginPath(); g.arc(xy[0], xy[1], 2.6, 0, 6.2832); g.fill(); });
    if (pts.length) { const l = pts[pts.length - 1]; g.font = '600 13px ' + css('--sans'); g.textAlign = 'left'; g.fillText(s.name_in_source, l[0] + 8, l[1] + 4); }
    }
  }
  if (ENVD) {
    // The hovered point's own range, drawn bold with end ticks, so one line can be read in the crowd.
    const hs = hover && envSeg(hover);
    if (hs) {
      const [xa, ya, xb, yb] = [X(hs[0]), Y(hs[1]), X(hs[2]), Y(hs[3])];
      g.strokeStyle = css('--bg'); g.lineWidth = 5; g.beginPath(); g.moveTo(xa, ya); g.lineTo(xb, yb); g.stroke();
      g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); g.moveTo(xa, ya); g.lineTo(xb, yb); g.stroke();
      for (const [px, py] of [[xa, ya], [xb, yb]]) { g.beginPath(); g.arc(px, py, 2.6, 0, 6.2832); g.fillStyle = ink; g.fill(); }
    }
  }
  if (hover) { g.strokeStyle = ink; g.lineWidth = 1.5; g.beginPath(); g.arc(hover.x, hover.y, 6, 0, 6.2832); g.stroke(); }
  if (brush) { g.fillStyle = css('--sel'); g.globalAlpha = 0.08; g.fillRect(brush.x0, brush.y0, brush.x1 - brush.x0, brush.y1 - brush.y0); g.globalAlpha = 1; g.strokeStyle = css('--sel'); g.lineWidth = 1; g.setLineDash([4, 3]); g.strokeRect(brush.x0, brush.y0, brush.x1 - brush.x0, brush.y1 - brush.y0); g.setLineDash([]); }
  g.restore();
  $('zoom-reset').disabled = !zoomed; $('zoom-out').disabled = !zoomed;
  $('zoom-state').textContent = zoomed ? (P ? 'Zoomed in.' : 'Zoomed: ' + rg.x.map((a) => a.toFixed(2)).join(' to ') + ' by ' + rg.y.map((a) => a.toFixed(2)).join(' to ') + '.') : '';
  const outNote = nOut ? (P ? (zoomed ? ` ${nOut.toLocaleString('en')} points are outside this zoomed view.` : ` ${nOut} points are outside this window, marked on its edge.`) : (zoomed ? ` ${nOut.toLocaleString('en')} measurements lie outside this zoomed window.` : ` ${nOut} measurements lie outside this window; they are marked as small diamonds on its edge.`)) : '';
  const kidsShown = D.datasets.some((d) => d.name === 'aeg-d-kids1000-rar' && !state.hide.includes(d.key));
  const openNote = state.err && state.view === 'obs' ? (P
    ? ` Up-and-down bars: uncertainty of the observed pull. Side-to-side bars: uncertainty of the pull from detected matter, where it is given. Each side is drawn as given, so bars can be lopsided. An arrow at the bottom means the uncertainty reaches zero.${kidsShown ? ' ' + LBL.kidsErr[1] : ''}`
    : ` Error bars, each side as given (_lo and _hi separately): vertical, g_obs; horizontal, g_bar from the row's own g_bar error columns. ${state.errk === 'full' ? 'Full: g_obs_err and g_bar_err as released, including terms that shift a whole system together (distance, inclination, mass-to-light scatter).' : 'Per point: the point-scale columns where the package has them (g_obs_err_point, g_bar_err_point; SPARC v1: rotation-speed error); where a package has point-scale g_bar columns but leaves a row empty (the source gives no point-scale g_bar error), no horizontal bar is drawn. Uncertainties shared by a whole system or dataset are listed on the dataset and system pages.'} ${nOpen ? nOpen + ' vertical bars reach zero (arrow at the bottom: no lower end on a log axis).' : ''}${nOpenX ? ' ' + nOpenX + ' horizontal bars reach zero and run to the left edge.' : ''}${kidsShown ? ' ' + LBL.kidsErr[0] : ''}`) : '';
  $('zoom-state').textContent += outNote + openNote;
  $('neg-note').textContent = nNeg ? `${nNeg} measurements have g_bar ≤ 0 at these settings (a component pulls outward) and cannot be placed on log axes; they are listed in the downloads.` : '';
  $('fig').setAttribute('aria-label', LBL['aria_' + v][+P]);
  const pn = $('pick-note');
  if (pickStats) {
    const t = state.pick === 'outer' ? LBL.pickOuter[+P] : LBL.pickLight[+P].replace('{k}', LIGHT_K);
    const left = state.pick === 'light' ? ' ' + LBL.pickLeft[+P].replace('{short}', pickStats.short).replace('{none}', pickStats.noRadius) : '';
    pn.innerHTML = t.replace('{n}', pickStats.shown).replace('{N}', pickStats.systems) + left; pn.hidden = false;
  } else pn.hidden = true;
  const projShown = D.datasets.some((d) => !state.hide.includes(d.key) && d.rows.some((r) => r.r_kind === 'projected'));
  lensStats(v, P, ENVD);
  if (v === 'env') envChips();
  $('lens-note').innerHTML = LBL.lens[v][+P] + (RADIAL.includes(v) && D.datasets.some((d) => !d.systems && !state.hide.includes(d.key)) ? ' ' + LBL.noRadius[+P] : '') + (projShown ? ' ' + LBL.projected[v][+P] + ' ' + LBL.lensCut[+P] : '');
}

// Each lens's own controls are shown with that lens only, whichever lens came before.
function lensControls(v) {
  const show = { envctl: v === 'env', envkey: v === 'env', sysctl: v === 'sys' };
  if (v !== 'sys') { const ch = $('sys-ch'); if (ch) ch.hidden = true; }
  for (const [id, on] of Object.entries(show)) { const el = $(id); if (el) el.hidden = !on; }
  if (v !== 'env' && v !== 'sys') { const st = $('lens-stats'); if (st) { st.hidden = true; st.innerHTML = ''; } }
}

// ---------- Envelope helpers (D-126 rule 1) ----------
let envFocus = null;
function envSeg(h) { if (state.view !== 'env' || !h || !h.d) return null; const di = D.datasets.indexOf(h.d), e = envelope(D)[di]; return e && !e.none ? e.seg[h.r.index] : null; }
function envChips() {
  const box = $('env-chips'); if (!box) return;
  const E = envelope(D), list = D.datasets.filter((d, di) => !E[di].none && !state.hide.includes(d.key)), P = plain();
  const want = list.map((d) => d.key).join('|') + (P ? ':p' : ':t');
  if (box.dataset.keys !== want) {
    box.innerHTML = `<button class="fchip" data-envf="">${P ? 'All' : 'All datasets'}</button>` + list.map((d) => `<button class="fchip" data-envf="${d.key}"><span class="dot" style="background:var(${COLOR[d.name] || '--muted'})"></span>${shortName(d, P)}</button>`).join('');
    box.dataset.keys = want;
  }
  box.querySelectorAll('[data-envf]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.envf || null) === envFocus)));
  const on = box.querySelector('[aria-pressed=true]');
  if (on && box.scrollWidth > box.clientWidth + 2) { const l = on.offsetLeft - box.offsetLeft, r = l + on.offsetWidth; if (l < box.scrollLeft || r > box.scrollLeft + box.clientWidth) box.scrollLeft = Math.max(0, l - 24); }
}
function shortName(d, P) { const n = d.title.split(':')[0]; return { 'aeg-d-sparc': 'SPARC', 'aeg-d-gc-baumgardt': P ? 'Star clusters' : 'Globular clusters', 'aeg-d-dwarfs': P ? 'Small galaxies' : 'Dwarfs', 'aeg-d-strong-lensing': P ? 'Light-bending' : 'Strong lenses', 'aeg-d-xcop': P ? 'Galaxy clusters' : 'X-COP' }[d.name] || n; }

// ---------- Systematics lens (D-126 rules 2-4) ----------
let sysCtx = null; // the dataset and property shown, for the controls and the stats panel
function sysChoice() {
  const list = sysDatasets(D); if (!list.length) return null;
  const d = list.find((x) => x.key === state.sysd) || list[0], props = sysProps(d);
  const p = props.find((x) => x.key === state.sysp) || props[0];
  return { list, d, props, p };
}
function hashJitter(id) { let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return ((h >>> 0) / 4294967296 - 0.5) * 0.36; }
function drawSys(g, W, L, T, pw, ph, narrow, P) {
  hits = []; sysCtx = sysChoice();
  const ctl = $('sysctl'); if (ctl) ctl.hidden = !sysCtx;
  if (!sysCtx) { geom = null; return; }
  const { d, p } = sysCtx, st = sysStats(d, p), c = colorFor(d, d.rows[0]);
  syncSysControls();
  const ch = $('sys-ch'); if (ch) { ch.hidden = !anyChange(D.datasets); ch.textContent = P ? 'Your assumption changes are kept but not used here: this view always uses the sources’ own settings.' : 'Your assumption changes are not applied in this lens: offsets use the sources’ defaults (D-126 rule 2). They still apply in the other lenses.'; }
  const ys = st.pts.map((q) => q.y), ylo = Math.min(-1, Math.floor((Math.min(...ys) - 0.05) * 10) / 10), yhi = Math.max(0.6, Math.ceil((Math.max(...ys) + 0.05) * 10) / 10);
  let rg, xfmt = null, xstep;
  if (st.kind === 'num') {
    const xs = st.pts.map((q) => q.px), a = Math.min(...xs), b = Math.max(...xs), pad = (b - a) * 0.05 || 0.5;
    rg = { x: [a - pad, b + pad], y: [ylo, yhi] }; xstep = niceStep(rg.x[1] - rg.x[0]);
    if (p.log) { xstep = Math.max(xstep, 0.5); xfmt = (v) => { const t = Math.pow(10, v); return t >= 1e4 || t < 1e-2 ? sci(t) : String(+t.toPrecision(2)); }; }
  } else { rg = { x: [-0.6, st.groups.length - 0.4], y: [ylo, yhi] }; xstep = 1; xfmt = () => ''; }
  geom = { L, T, pw, ph, rg, base: rg, sys: true };
  const xl = (P ? p.p : p.t) + (p.log ? (P ? ' (spaced by powers of ten)' : ' (log scale)') : '');
  const { X, Y } = axes(g, W, L, T, pw, ph, rg, st.kind === 'num' ? xl : '', narrow ? LBL.ysys[+P].replace(' (dex)', '') : LBL.ysys[+P], xstep, 0.2, 1, xfmt);
  if (st.kind === 'cat') {
    g.font = (narrow ? '11px ' : '12px ') + css('--sans'); g.fillStyle = css('--muted'); g.textAlign = 'center';
    st.groups.forEach((gr, i) => { g.fillText(gr.key.length > 18 && narrow ? gr.key.slice(0, 16) + '…' : gr.key, X(i), T + ph + 16); g.fillText(`${gr.n}`, X(i), T + ph + 30); });
    g.font = (W < 560 ? '12px ' : '14px ') + css('--sans'); g.fillStyle = css('--ink'); g.fillText(P ? p.p : p.t, L + pw / 2, T + ph + 48);
  }
  const ink = css('--ink');
  g.save(); g.beginPath(); g.rect(L, T, pw, ph); g.clip();
  g.setLineDash([6, 4]); g.strokeStyle = ink; g.lineWidth = 1.1; g.beginPath(); g.moveTo(L, Y(0)); g.lineTo(L + pw, Y(0)); g.stroke(); g.setLineDash([]);
  // Systems: one mark each, same style whatever the property shows (D-126 rule 4).
  for (const q of st.pts) {
    const x = st.kind === 'num' ? X(q.px) : X(q.gi + hashJitter(q.s.system_id)), y = Y(q.y);
    g.fillStyle = c; g.globalAlpha = 0.7; g.beginPath(); g.arc(x, y, narrow ? 2.6 : 3, 0, 6.2832); g.fill(); g.globalAlpha = 1;
    const r = d.rows[q.s.rows[0]];
    hits.push({ x, y, d, r, q: r, sysv: q });
  }
  // Bin or group medians with their 95% intervals; open marker where a group has under 5 systems.
  const mark = (x, med, ci) => {
    g.strokeStyle = ink; g.lineWidth = 1.6;
    if (ci) { g.beginPath(); g.moveTo(x, Y(ci[0])); g.lineTo(x, Y(ci[1])); g.moveTo(x - 4, Y(ci[0])); g.lineTo(x + 4, Y(ci[0])); g.moveTo(x - 4, Y(ci[1])); g.lineTo(x + 4, Y(ci[1])); g.stroke(); }
    g.fillStyle = ci ? ink : css('--bg'); g.beginPath(); g.arc(x, Y(med), 5, 0, 6.2832); g.fill(); g.stroke();
  };
  if (st.kind === 'num') st.bins.forEach((b) => mark(X(b.x), b.med, b.ci));
  else st.groups.forEach((gr, i) => mark(X(i), gr.med, gr.ci));
  const sel = state.sel && hits.find((h) => h.r.system_id === state.sel);
  if (sel) { g.strokeStyle = css('--sel'); g.lineWidth = 2; g.beginPath(); g.arc(sel.x, sel.y, 7, 0, 6.2832); g.stroke(); g.font = '600 13px ' + css('--sans'); g.fillStyle = css('--sel'); g.textAlign = 'left'; g.fillText(d.sysById[state.sel].name_in_source, sel.x + 10, sel.y + 4); }
  if (hover) { g.strokeStyle = ink; g.lineWidth = 1.5; g.beginPath(); g.arc(hover.x, hover.y, 6, 0, 6.2832); g.stroke(); }
  g.restore();
  $('zoom-reset').disabled = true; $('zoom-out').disabled = true; $('zoom-state').textContent = ''; $('neg-note').textContent = '';
  $('fig').setAttribute('aria-label', LBL.aria_sys[+P] + ': ' + (P ? p.p : p.t) + ', ' + d.title.split(':')[0]);
  $('pick-note').hidden = true;
  $('caption-state').textContent = '';
  lensStats('sys', P, null);
  $('lens-note').innerHTML = LBL.lens.sys[+P];
}
function syncSysControls() {
  const ds = $('sys-ds'), pr = $('sys-prop'); if (!ds || !sysCtx) return;
  const want = sysCtx.list.map((d) => d.key).join('|');
  if (ds.dataset.keys !== want) { ds.innerHTML = sysCtx.list.map((d) => `<option value="${d.key}">${d.title.split(':')[0]}</option>`).join(''); ds.dataset.keys = want; }
  ds.value = sysCtx.d.key;
  const P = plain(), pk = sysCtx.d.key + (P ? ':p' : ':t');
  if (pr.dataset.keys !== pk) { pr.innerHTML = sysCtx.props.map((p) => `<option value="${p.key}">${P ? p.p : p.t}</option>`).join(''); pr.dataset.keys = pk; }
  pr.value = sysCtx.p.key;
}

// The numbers under the chart for the two D-126 lenses; hidden for the others.
const f2 = (v) => { if (v === null || v === undefined || !isFinite(v)) return '–'; const t = Math.abs(v).toFixed(2); return t === '0.00' ? '0.00' : (v > 0 ? '+' : '−') + t; };
function lensStats(v, P, ENVD) {
  const el = $('lens-stats'); if (!el) return;
  if (v === 'env' && ENVD) {
    const h1 = P ? 'Each mark moves' : 'Each point moves (median)', h2 = P ? 'The pattern moves' : 'Running median moves at fixed g_bar';
    const rows = D.datasets.map((d, di) => [d, ENVD[di]]).filter(([d]) => !state.hide.includes(d.key));
    el.innerHTML = `<table class="envtab env"><thead><tr><th>${P ? 'Dataset' : 'Dataset'}</th><th>${h1}</th><th>${h2}</th></tr></thead><tbody>` +
      rows.map(([d, e]) => `<tr${e.none ? '' : ` data-envf="${d.key}" tabindex="0" class="envrow${envFocus === d.key ? ' on' : ''}"`}><td><span class="dot" style="background:var(${COLOR[d.name] || '--muted'})"></span>${d.title.split(':')[0]}</td>` + (e.none ? `<td colspan="2" class="muted">${P ? 'no adjustable assumptions' : 'no adjustable assumptions: no envelope'}</td>` : `<td data-h="${h1}">${e.span.toFixed(2)} dex</td><td data-h="${h2}">${e.shift === null ? '–' : e.shift.toFixed(2) + ' dex'}${e.dropped ? ` <span class="muted">(${e.dropped} left out: g ≤ 0 at a range end)</span>` : ''}${e.minIsDef ? ` <span class="muted">${P ? '(the low end is the usual setting, so the dashed line lies on the solid one)' : '(the registered minimum is the default: the dashed median lies on the solid one)'}</span>` : e.maxIsDef ? ` <span class="muted">${P ? '(the high end is the usual setting, so the dotted line lies on the solid one)' : '(the registered maximum is the default: the dotted median lies on the solid one)'}</span>` : ''}</td>`) + '</tr>').join('') +
      `</tbody></table><p class="small muted">${P ? 'In powers of ten on the ratio: 0.30 means a factor of 2. The ranges are the sources’ published ranges, not statistical intervals. Tap a row to show that group alone.' : 'Heights in log (g_obs / g_bar). Ranges: the sources’ published ranges (assumption registry), not statistical intervals; dataset-wide assumptions only. Numbers use every measurement, whatever the point choice. Select a row to show that dataset alone.'}</p>`;
    el.hidden = false; return;
  }
  if (v === 'sys' && sysCtx) {
    const { d, p, props } = sysCtx, st = sysStats(d, p), k = props.length, chance = Math.round((1 - Math.pow(0.95, k)) * 100);
    let body;
    if (st.kind === 'num') body = `${P ? 'Rank correlation' : 'Spearman rank correlation'} ρ = ${f2(st.rho)} <span class="muted">(95%: ${f2(st.rci[0])} to ${f2(st.rci[1])})</span> · ${st.n} ${P ? 'objects' : 'systems'}`;
    else body = `<table class="envtab"><thead><tr><th>${P ? 'Kind' : 'Group'}</th><th>n</th><th>${P ? 'Middle value' : 'Median offset'}</th><th>${P ? 'Difference from' : 'Difference from'} ${st.ref}</th></tr></thead><tbody>` + st.groups.map((gr) => `<tr><td>${gr.key}</td><td>${gr.n}</td><td>${f2(gr.med)}${gr.ci ? ` <span class="muted">(${f2(gr.ci[0])} to ${f2(gr.ci[1])})</span>` : ' <span class="muted">(under 5)</span>'}</td><td>${gr.key === st.ref ? '<span class="muted">reference</span>' : gr.diff !== undefined ? `${f2(gr.diff)} <span class="muted">(${f2(gr.dci[0])} to ${f2(gr.dci[1])})</span>` : '<span class="muted">–</span>'}</td></tr>`).join('') + '</tbody></table>';
    el.innerHTML = `<p>${body}</p><p class="small muted">${P ? `This dataset has ${k} properties to compare. Even if none of them mattered, there would be about a ${chance}% chance that at least one would look different just by luck. The bars show the likely range of each middle value (95%).` : `${k} properties are offered for this dataset (D-126 rule 3). If none had any effect, the chance that at least one of them would show a 95% interval excluding zero is about ${chance}% (1 − 0.95^${k}, treating them as independent). Intervals: bootstrap 95%, ${SYS.boot.toLocaleString('en')} resamples, fixed seed. No p-values are given.`}</p>`;
    el.hidden = false; return;
  }
  el.hidden = true; el.innerHTML = '';
}

function legend() {
  const P = plain();
  const items = D.datasets.map((d) => {
    const shape = d.rows[0].method_class, single = d.rows[0].kind === 'system_value', c = PROPS[state.col] ? '--muted' : COLOR[d.name] || '--sparc';
    const proj = d.rows[0].r_kind === 'projected';
    // Each swatch is the mark as drawn on the chart. Lens: ring with a centre dot. One value per system: a tinted disc
    // with an outline. A plain thin ring is reserved for flags (below).
    const cc = `var(${state.col === 'channel' ? (shape === 'lensing' ? '--kids' : '--sparc') : c})`;
    const sw = proj ? `width:12px;height:12px;border-radius:50%;border:1.9px solid ${cc};background:radial-gradient(circle, ${cc} 0 2px, transparent 2.6px)` : shape === 'lensing' ? `width:8px;height:8px;border:1.5px solid ${cc};transform:rotate(45deg)` : (single ? `width:9px;height:9px;border-radius:50%;border:1.5px solid ${cc};background:color-mix(in srgb, ${cc} 35%, transparent)` : `${shape === 'kinematic' ? 'border-radius:50%;' : ''}background:${cc}`);
    const on = !state.hide.includes(d.key);
    return `<li><button type="button" class="item" data-leg="${d.key}" aria-pressed="${on}"><span class="sw" style="${sw}" aria-hidden="true"></span><span>${LBL.ds[d.key][+P]}${proj ? ' · ' : ': '}${LBL.weight[d.key]}</span></button></li>`;
  });
  items.push(`<li><span class="item"><span class="sw" style="border-radius:50%;border:1.2px solid var(--flag)" aria-hidden="true"></span><span>${LBL.flagged[+P]}</span></span></li>`);
  if (D.datasets.some((d) => !state.hide.includes(d.key) && d.rows.some((r) => r.limit === 'upper'))) items.push(`<li><span class="item"><svg class="sw" viewBox="0 0 12 16" style="height:16px" aria-hidden="true"><path d="M6 6v9M3 11.5 6 15l3-3.5" fill="none" stroke="var(--muted)" stroke-width="1.4"/><circle cx="6" cy="5" r="3.6" fill="var(--bg)" stroke="var(--muted)" stroke-width="1.4"/></svg><span>${P ? 'Upper limit: the true pull is at or below this point' : 'Upper limit on g_obs (dispersion given only as a limit)'}</span></span></li>`);
  if (Object.keys(state.per).length) items.push(`<li><span class="item"><span class="sw" style="border:1px solid var(--range)" aria-hidden="true"></span><span>${P ? 'Square: a system changed on its own page' : 'Square: distance or inclination changed for this system on its page'}</span></span></li>`);
  if (anyChange(D.datasets) && state.arrows !== false) items.push(`<li><span class="item"><span class="sw" style="height:2px;background:var(--range)" aria-hidden="true"></span><span>${P ? 'Arrow: where each point moved from' : 'Arrow: from the default position to the position at the changed assumptions'}</span></span></li>`);
  $('legend').innerHTML = items.join('');
  $('legend').querySelectorAll('[data-leg]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.leg, others = D.datasets.map((d) => d.key).filter((x) => x !== k);
    const only = !state.hide.includes(k) && others.every((x) => state.hide.includes(x));
    set({ hide: only ? [] : others });
  }));
  D.datasets.forEach((d) => { const cb = $('ds-' + d.short); if (cb) cb.checked = !state.hide.includes(d.key); });
  $('caption-state').textContent = anyChange(D.datasets) ? (P ? 'Some assumptions are changed (listed at the top); arrows show where points moved.' : 'Assumptions changed from the sources’ defaults (listed at the top); arrows show each point’s shift.') : (P ? 'Assumptions as the sources give them.' : 'Assumptions at the sources’ defaults.');
}

function card() {
  const d = state.sel && D.datasets.find((x) => x.sysById && x.sysById[state.sel]);
  $('card-empty').hidden = !!d; $('card-body').hidden = !d;
  if (!d) return;
  const s = d.sysById[state.sel], di = D.datasets.indexOf(d), rows = s.rows.map((i) => cache[di][i]).filter((q) => q.g_bar > 0);
  $('card-name').textContent = s.name_in_source;
  $('card-meta').textContent = `${d.kind_words && d.kind_words[s.system_id] ? d.kind_words[s.system_id][plain() ? 'p' : 't'] : s.class_in_source} · ${d.title.split(':')[0]} · ${s.rows.length && s.rows.every((i) => d.rows[i].r_kind === 'projected') ? (plain() ? 'one value, measured in projection inside the ring' : 'one value, projected, inside the Einstein radius R_E') : s.rows.length && s.rows.every((i) => d.rows[i].kind === 'system_value') ? 'one value, at the 3D half-light radius' : rows.length + ' radii'}` + (state.pick !== 'all' ? ' · the map shows one of them (' + (state.pick === 'outer' ? 'the outermost' : 'the first at ≥ ' + LIGHT_K + ' × half-light radius') + ')' : '');
  $('card-link').href = BASE + 'systems/' + s.system_id + '/';
  // Equilibrium flag (D-109 rule 3): the source's statement, quoted, with the decision.
  const eq = LBL.eqFlags[s.system_id], eqEl = $('card-eq');
  eqEl.hidden = !(eq && eq.dataset === d.key);
  $('card-flags').textContent = s.rows.some((i) => ringed(d.rows[i].flags)) ? 'Some measurements are flagged; see Known issues.' : eqEl.hidden ? 'No flags on this system.' : 'No measurement is ringed.';
  if (!eqEl.hidden) eqEl.innerHTML = (plain() ? `<b>Note:</b> the source says this cluster’s gas is not settled: “${esc(eq.quote)}”. The observed pull here assumes settled gas; the cluster stays on the map with this note.` : `<b>Flag:</b> the source states “${esc(eq.quote)}” (${esc(eq.where)}${eq.cites ? ', citing ' + esc(eq.cites) : ''}). g_obs here is hydrostatic; plotted and flagged until the equilibrium test is applied.`) + ` <a href="${esc(eq.url)}">${esc(eq.decision)}</a>`;
  const prof = $('card-prof'), W = Math.max(220, prof.parentElement.clientWidth - 34), H = Math.round(W * 0.62), g = setup(prof, W, H);
  const isLog = d.name === 'aeg-d-xcop';
  let lo = Infinity, hi = -Infinity; rows.forEach((q) => { lo = Math.min(lo, lg(q.g_bar), lg(q.g_obs)); hi = Math.max(hi, lg(q.g_bar), lg(q.g_obs)); });
  lo = Math.floor(lo * 2) / 2; hi = Math.ceil(hi * 2) / 2;
  const rv = (r) => (isLog ? Math.log10(r) : r), r0 = isLog ? rv(rows[0].r_kpc) : 0, r1 = rv(rows[rows.length - 1].r_kpc);
  const L = 44, T = 8, B = 30, pw = W - L - 6, ph = H - T - B;
  const X = (r) => L + (rv(r) - r0) / (r1 - r0) * pw, Y = (v) => T + (hi - v) / (hi - lo) * ph;
  g.strokeStyle = css('--ink'); g.lineWidth = 0.8; g.strokeRect(L, T, pw, ph);
  g.font = '11px ' + css('--mono'); g.fillStyle = css('--muted'); g.textAlign = 'right';
  [lo, (lo + hi) / 2, hi].forEach((v) => g.fillText(v.toFixed(1), L - 5, Y(v) + 4));
  g.textAlign = 'center'; const rS = rows[0].r_kpc, rE = rows[rows.length - 1].r_kpc;
  (isLog ? [rS, Math.sqrt(rS * rE), rE] : [0, rE / 2, rE]).forEach((r) => g.fillText(r < 10 ? r.toFixed(1) : String(Math.round(r)), X(r), T + ph + 14));
  g.font = '12px ' + css('--sans'); g.fillStyle = css('--ink'); g.fillText(isLog ? 'radius (kpc, log scale)' : 'radius (kpc)', L + pw / 2, H - 2);
  g.strokeStyle = css('--bar'); g.lineWidth = 1.8; g.beginPath(); rows.forEach((q, i) => (i ? g.lineTo(X(q.r_kpc), Y(lg(q.g_bar))) : g.moveTo(X(q.r_kpc), Y(lg(q.g_bar))))); g.stroke();
  g.fillStyle = css('--sel'); rows.forEach((q) => { g.beginPath(); g.arc(X(q.r_kpc), Y(lg(q.g_obs)), 2.3, 0, 6.2832); g.fill(); });
  prof.setAttribute('aria-label', `log g_obs and log g_bar of ${s.name_in_source} against radius`);
}

function render() { compute(); computePick(); prepareCats(); draw(); legend(); colorKey(); card(); syncControls(); }
function syncControls() {
  document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  const on = document.querySelector(`[data-view="${state.view}"]`), row = on && on.parentElement;
  if (row && row.scrollWidth > row.clientWidth + 2) { const l = on.offsetLeft - row.offsetLeft, r = l + on.offsetWidth; if (l < row.scrollLeft || r > row.scrollLeft + row.clientWidth) row.scrollLeft = Math.max(0, r - row.clientWidth + 12); }
  document.querySelectorAll('[data-lens-one]').forEach((p) => { p.hidden = p.dataset.lensOne !== state.view; });
  document.querySelectorAll('[data-marks]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.marks === state.marks)); b.disabled = state.pick !== 'all'; });
  document.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === state.pick)));
  $('colsel').value = state.col in PROPS || state.col === 'channel' ? state.col : 'dataset';
  $('err').checked = state.err;
  document.querySelectorAll('[data-errk]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.errk === (state.errk || 'point'))));
}

function nearest(ev) {
  const rect = $('fig').getBoundingClientRect(), mx = ev.clientX - rect.left, my = ev.clientY - rect.top;
  let best = null, bd = 64; for (const h of hits) { const dd = (h.x - mx) ** 2 + (h.y - my) ** 2; if (dd < bd) { bd = dd; best = h; } } return best;
}

export async function start() {
  D = await loadData();
  computeDataRange();
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => set({ view: b.dataset.view, zoom: null })));
  const envPick = (ev) => { const t = ev.target.closest('[data-envf]'); if (!t) return; const k = t.dataset.envf || null; set({ envf: k === envFocus ? null : k, zoom: null }); };
  for (const id of ['env-chips', 'lens-stats']) { const el = $(id); if (!el) continue; el.addEventListener('click', envPick); el.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('tr[data-envf]')) { ev.preventDefault(); envPick(ev); } }); }
  const sds = $('sys-ds'), spr = $('sys-prop');
  if (sds) sds.addEventListener('change', () => set({ sysd: sds.value, sysp: null }));
  if (spr) spr.addEventListener('change', () => set({ sysp: spr.value }));
  document.querySelectorAll('[data-marks]').forEach((b) => b.addEventListener('click', () => set({ marks: b.dataset.marks })));
  document.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => set({ pick: b.dataset.pick })));
  $('colsel').addEventListener('change', (e) => set({ col: e.target.value }));
  $('err').addEventListener('change', (e) => set({ err: e.target.checked }));
  document.querySelectorAll('[data-errk]').forEach((b) => b.addEventListener('click', () => set({ errk: b.dataset.errk, err: true })));
  $('arrows').addEventListener('change', (e) => { state.arrows = e.target.checked; render(); });
  D.datasets.forEach((d) => { const cb = $('ds-' + d.short); if (cb) cb.addEventListener('change', () => set({ hide: cb.checked ? state.hide.filter((k) => k !== d.key) : [...state.hide, d.key] })); });
  $('card-clear').addEventListener('click', () => set({ sel: null }));
  const fig = $('fig'), tip = $('tip'), box = $('figbox');
  wireZoom(fig);
  // iOS Safari treats a tap whose emulated mousemove changes the page (here: showing the tooltip)
  // as a hover and then drops the click, so the first tap on a point never selected it. Touch
  // taps therefore skip the hover path; the click handler selects and shows the tooltip itself.
  let lastTouch = -1e9;
  fig.addEventListener('pointerdown', (ev) => { if (ev.pointerType !== 'mouse') lastTouch = Date.now(); }, { capture: true });
  const fromTouch = () => Date.now() - lastTouch < 1500;
  const tipFor = (h, touch) => {
    if (h.sysv) { const sv = h.sysv, p = sysCtx.p, Pl = plain(); const val = typeof sv.x === 'number' ? (Math.abs(sv.x) >= 100 || Math.abs(sv.x) < 0.01 ? sci(sv.x) : (+sv.x.toPrecision(3)).toString()) : sv.x; showTip(tip, box, `<b>${h.d.sysById[h.r.system_id].name_in_source}</b><br>${Pl ? p.p : p.t}: ${val}<br>${Pl ? 'Above or below the pattern' : 'Offset'}: ${f2(sv.y)} dex` + (touch ? '<br><span class="muted">Selected</span>' : '<br><span class="muted">Click to select</span>'), h.x, h.y); return; }
    const q = h.q, r = h.r, name = r.system_id ? h.d.sysById[r.system_id].name_in_source : (LBL.bin + (r.x_kids1000_rar_sample ? ' · ' + r.x_kids1000_rar_sample.replace(/_/g, ' ') : ''));
    const Pp = PROPS[state.col], pv = Pp ? Pp.get(h.d, r) : null;
    const propLine = Pp ? `<br>${Pp.label.replace(/ \(.*\)$/, '')}: ${pv === null || pv === undefined ? 'not given' : Pp.kind === 'cont' ? Pp.fmt(pv) : pv}` : '';
    const proj = r.r_kind === 'projected', Pl = plain();
    const es = envSeg(h), envLine = es ? (Pl ? `<br>Across the published ranges: ${(10 ** Math.min(es[1], es[3])).toPrecision(2)} to ${(10 ** Math.max(es[1], es[3])).toPrecision(2)} × the pull from detected matter` : `<br>Across the published ranges: log (g_obs / g_bar) ${f2(es[1])} (all at minimum) to ${f2(es[3])} (all at maximum)`) : '';
    const extra = envLine + propLine + (state.view === 'mass' ? (proj ? `<br>M_E, projected ${sci(massOf(q.g_obs, q.r_kpc))} M☉<br>M_bar(&lt;R_E), projected ${sci(massOf(q.g_bar, q.r_kpc))} M☉` : `<br>M_g,obs(&lt;r) ${sci(massOf(q.g_obs, q.r_kpc))} M☉<br>M_bar(&lt;r) ${sci(massOf(q.g_bar, q.r_kpc))} M☉`) : state.view === 'speed' ? `<br>V_obs ${speedOf(q.g_obs, q.r_kpc).toFixed(1)} km s⁻¹` : '');
    showTip(tip, box, `<b>${name}</b>${state.pick !== 'all' && r.system_id ? '<br><span class="muted">' + (state.pick === 'outer' ? 'Outermost measured radius' : 'First measured radius ≥ ' + LIGHT_K + ' × half-light radius') + '</span>' : ''}<br>${proj ? LBL.ds[h.d.key][+Pl] : h.d.title.split(':')[0]}${r.r_kpc !== null && r.r_kpc !== undefined ? (proj ? ' · R_E = ' : ' · r = ') + (q.r_kpc < 10 ? q.r_kpc.toFixed(2) : Math.round(q.r_kpc)) + ' kpc' : ''}<br>g_obs ${r.limit === 'upper' ? '< ' : ''}${sci(q.g_obs)} m s⁻²${r.limit === 'upper' ? (plain() ? ' (upper limit)' : ' (upper limit: the source gives only a limit on the dispersion)') : ''}<br>g_bar ${sci(q.g_bar)} m s⁻²${extra}<br>g_obs / g_bar ${(q.g_obs / q.g_bar).toFixed(2)}${proj ? '<br><span class="muted">' + LBL.projTip[+Pl] + '</span>' : ''}${r.flags ? '<br><span style="color:var(--flag)">Flagged: ' + r.flags.replace(/;/g, ', ') + '</span>' : ''}<br><span class="muted">${r.measurement_id}</span>${r.system_id ? (touch ? '<br><span class="muted">Selected</span>' : '<br><span class="muted">Click to select</span>') : ''}`, h.x, h.y);
  };
  fig.addEventListener('mousemove', (ev) => {
    if (brush || pinch || panning || fromTouch()) return;
    const h = nearest(ev); hover = h; draw();
    if (!h) { tip.hidden = true; return; }
    tipFor(h, false);
  });
  fig.addEventListener('mouseleave', () => { hover = null; tip.hidden = true; draw(); });
  // Touch: no floating tooltip over the chart. On the phone page a bar pinned to the bottom of the
  // screen names what was tapped, with a link to its page; in Explore the Selected tab shows it.
  const peek = $('peek'), inExplore = () => document.body.classList.contains('explore');
  const showPeek = (h) => {
    if (!peek) return;
    if (!h) { peek.hidden = true; return; }
    const r = h.r, q = h.q, Pl = plain(), proj = r.r_kind === 'projected';
    if (h.sysv) { $('peek-name').textContent = h.d.sysById[r.system_id].name_in_source; $('peek-meta').textContent = `${Pl ? sysCtx.p.p : sysCtx.p.t}: ${typeof h.sysv.x === 'number' ? +h.sysv.x.toPrecision(3) : h.sysv.x} · ${Pl ? 'above or below the pattern' : 'offset'} ${f2(h.sysv.y)} dex`; const lk = $('peek-open'); lk.hidden = false; lk.href = BASE + 'systems/' + r.system_id + '/'; peek.hidden = false; return; }
    $('peek-name').textContent = r.system_id ? h.d.sysById[r.system_id].name_in_source : (LBL.bin + (r.x_kids1000_rar_sample ? ' · ' + r.x_kids1000_rar_sample.replace(/_/g, ' ') : ''));
    const rr = q.r_kpc !== null && q.r_kpc !== undefined ? ((proj ? ' · R_E = ' : ' · r = ') + (q.r_kpc < 10 ? q.r_kpc.toFixed(2) : Math.round(q.r_kpc)) + ' kpc') : '';
    const ratio = (q.g_obs / q.g_bar).toFixed(2);
    $('peek-meta').textContent = (proj ? LBL.ds[h.d.key][+Pl] : h.d.title.split(':')[0]) + rr + ' · ' + (Pl ? `observed pull ${ratio} × the pull from detected matter` : `g_obs / g_bar ${r.limit === 'upper' ? '< ' : ''}${ratio}`);
    const link = $('peek-open'); link.hidden = !r.system_id; if (r.system_id) link.href = BASE + 'systems/' + r.system_id + '/';
    peek.hidden = false;
  };
  if (peek) $('peek-close').addEventListener('click', () => { peek.hidden = true; set({ sel: null }); });
  onChange(() => { if (peek && !state.sel && !peek.dataset.bin) peek.hidden = true; });
  fig.addEventListener('click', (ev) => {
    if (suppressClick) { suppressClick = false; return; }
    const h = nearest(ev), touch = fromTouch();
    if (touch) {
      hover = h; tip.hidden = true;
      if (inExplore()) { if (h && !h.r.system_id) tipFor(h, false); }
      else { if (peek) peek.dataset.bin = h && !h.r.system_id ? '1' : ''; showPeek(h); }
    }
    if (h && h.r.system_id) set({ sel: h.r.system_id }); else if (touch) draw();
  });
  wireSliders();
  onChange(render);
  window.addEventListener('atlas-theme', render); window.addEventListener('atlas-layer', render); window.addEventListener('atlas-sliding', render);
  new ResizeObserver(() => render()).observe(box);
  render();
}

// --- Zoom interactions: drag a box, Ctrl/⌘ + wheel, pinch, buttons and keys --------------------
let suppressClick = false, pinch = null, panMode = false, panning = null;
const toData = (px, py) => ({ x: geom.rg.x[0] + (px - geom.L) / geom.pw * (geom.rg.x[1] - geom.rg.x[0]), y: geom.rg.y[1] - (py - geom.T) / geom.ph * (geom.rg.y[1] - geom.rg.y[0]) });
function setZoom(x0, x1, y0, y1) {
  if (!geom || geom.sys) return; // the systematics lens has its own axes and no zoom
  const b = geom.base, cx = (a) => Math.min(b.x[1], Math.max(b.x[0], a)), cy = (a) => Math.min(b.y[1], Math.max(b.y[0], a));
  let z = [cx(Math.min(x0, x1)), cx(Math.max(x0, x1)), cy(Math.min(y0, y1)), cy(Math.max(y0, y1))];
  const full = z[0] <= b.x[0] + 1e-9 && z[1] >= b.x[1] - 1e-9 && z[2] <= b.y[0] + 1e-9 && z[3] >= b.y[1] - 1e-9;
  if (z[1] - z[0] < (b.x[1] - b.x[0]) / 400 || z[3] - z[2] < (b.y[1] - b.y[0]) / 400) return; // smallest window: 1/400 of the full range
  set({ zoom: full ? null : z });
}
function scaleAbout(fx, fy, cxData, cyData) {
  const r = geom.rg;
  setZoom(cxData - (cxData - r.x[0]) * fx, cxData + (r.x[1] - cxData) * fx, cyData - (cyData - r.y[0]) * fy, cyData + (r.y[1] - cyData) * fy);
}
function shift(dx, dy) {
  const r = geom.rg, b = geom.base, w = r.x[1] - r.x[0], h = r.y[1] - r.y[0];
  const x0 = Math.min(b.x[1] - w, Math.max(b.x[0], r.x[0] + dx * w)), y0 = Math.min(b.y[1] - h, Math.max(b.y[0], r.y[0] + dy * h));
  setZoom(x0, x0 + w, y0, y0 + h);
}
function panTo(r0, dxPx, dyPx) {
  const b = geom.base, w = r0.x[1] - r0.x[0], h = r0.y[1] - r0.y[0];
  const x0 = Math.min(b.x[1] - w, Math.max(b.x[0], r0.x[0] - dxPx / geom.pw * w)), y0 = Math.min(b.y[1] - h, Math.max(b.y[0], r0.y[0] + dyPx / geom.ph * h));
  setZoom(x0, x0 + w, y0, y0 + h);
}
function setPanMode(on) {
  panMode = on; const fig = $('fig');
  $('zoom-pan').setAttribute('aria-pressed', String(on));
  fig.classList.toggle('panning', on);
}
function wireZoom(fig) {
  const local = (ev) => { const rc = fig.getBoundingClientRect(); return { x: ev.clientX - rc.left, y: ev.clientY - rc.top }; };
  const inPlot = (p) => p.x >= geom.L && p.x <= geom.L + geom.pw && p.y >= geom.T && p.y <= geom.T + geom.ph;
  const touches = new Map();
  let start = null;
  fig.addEventListener('pointerdown', (ev) => {
    if (ev.pointerType === 'touch') {
      touches.set(ev.pointerId, local(ev));
      if (touches.size === 2) { const [a, b] = [...touches.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), c: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, rg: { x: [...geom.rg.x], y: [...geom.rg.y] } }; }
      return;
    }
    const p = local(ev); if (!inPlot(p)) return;
    if (ev.button === 1 || (ev.button === 0 && panMode)) { // middle button, or pan mode: drag to pan
      ev.preventDefault(); panning = { p, rg: { x: [...geom.rg.x], y: [...geom.rg.y] }, moved: false }; fig.setPointerCapture(ev.pointerId); fig.classList.add('grabbing'); return;
    }
    if (ev.button !== 0) return;
    start = p; fig.setPointerCapture(ev.pointerId);
  });
  // Stop the browser's own middle-button autoscroll over the chart.
  fig.addEventListener('mousedown', (ev) => { if (ev.button === 1) ev.preventDefault(); });
  fig.addEventListener('auxclick', (ev) => { if (ev.button === 1) ev.preventDefault(); });
  fig.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') {
      if (!touches.has(ev.pointerId)) return;
      touches.set(ev.pointerId, local(ev));
      if (panMode && touches.size === 1 && !pinch) {
        const t = [...touches.values()][0];
        if (!panning) panning = { p: t, rg: { x: [...geom.rg.x], y: [...geom.rg.y] }, moved: false };
        else { panning.moved = true; panTo(panning.rg, t.x - panning.p.x, t.y - panning.p.y); }
        return;
      }
      if (pinch && touches.size === 2) {
        const [a, b] = [...touches.values()], d = Math.hypot(a.x - b.x, a.y - b.y), c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const k = pinch.d / Math.max(d, 1), r0 = pinch.rg, sx = (r0.x[1] - r0.x[0]) / geom.pw, sy = (r0.y[1] - r0.y[0]) / geom.ph;
        const cx = r0.x[0] + (pinch.c.x - geom.L) * sx, cy = r0.y[1] - (pinch.c.y - geom.T) * sy;
        const w = (r0.x[1] - r0.x[0]) * k, h = (r0.y[1] - r0.y[0]) * k, mx = -(c.x - pinch.c.x) * sx * k, my = (c.y - pinch.c.y) * sy * k;
        const fx = (cx - r0.x[0]) / (r0.x[1] - r0.x[0]), fy = (cy - r0.y[0]) / (r0.y[1] - r0.y[0]);
        setZoom(cx - fx * w + mx, cx + (1 - fx) * w + mx, cy - fy * h + my, cy + (1 - fy) * h + my);
      }
      return;
    }
    if (panning) { const p = local(ev), dx = p.x - panning.p.x, dy = p.y - panning.p.y; if (Math.abs(dx) + Math.abs(dy) > 2) { panning.moved = true; $('tip').hidden = true; panTo(panning.rg, dx, dy); } return; }
    if (!start) return;
    const p = local(ev), L = geom.L, T = geom.T, R = L + geom.pw, Bm = T + geom.ph;
    const cx = (v) => Math.min(R, Math.max(L, v)), cy = (v) => Math.min(Bm, Math.max(T, v));
    if (geom && geom.sys) return;
    if (Math.abs(p.x - start.x) > 4 || Math.abs(p.y - start.y) > 4) { brush = { x0: Math.min(start.x, cx(p.x)), x1: Math.max(start.x, cx(p.x)), y0: Math.min(start.y, cy(p.y)), y1: Math.max(start.y, cy(p.y)) }; $('tip').hidden = true; draw(); }
  });
  const end = (ev) => {
    if (ev.pointerType === 'touch') { touches.delete(ev.pointerId); if (touches.size < 2) pinch = null; if (panning && touches.size === 0) { if (panning.moved) suppressClick = true; panning = null; } return; }
    if (panning) { if (panning.moved) suppressClick = true; panning = null; fig.classList.remove('grabbing'); return; }
    if (!start) return;
    const b = brush; start = null; brush = null;
    if (b && b.x1 - b.x0 > 8 && b.y1 - b.y0 > 8) { suppressClick = true; const p0 = toData(b.x0, b.y1), p1 = toData(b.x1, b.y0); setZoom(p0.x, p1.x, p0.y, p1.y); }
    else draw();
  };
  fig.addEventListener('pointerup', end); fig.addEventListener('pointercancel', end);
  fig.addEventListener('dblclick', () => set({ zoom: null }));
  fig.addEventListener('wheel', (ev) => {
    // Inside the plot the wheel zooms about the pointer: forward in, backward out. Outside the plot,
    // or backward at the full view (nothing further to zoom out to), the page scrolls as usual.
    const p = local(ev); if (!inPlot(p)) return;
    const dy = ev.deltaMode === 1 ? ev.deltaY * 33 : ev.deltaY;
    if (dy > 0 && !state.zoom) return;
    ev.preventDefault();
    const d = toData(p.x, p.y), f = Math.exp(Math.sign(dy) * Math.min(Math.abs(dy), 300) * 0.002);
    scaleAbout(f, f, d.x, d.y);
  }, { passive: false });
  fig.addEventListener('keydown', (ev) => {
    const r = geom.rg, c = { x: (r.x[0] + r.x[1]) / 2, y: (r.y[0] + r.y[1]) / 2 };
    const k = ev.key;
    if (k === '+' || k === '=') scaleAbout(0.67, 0.67, c.x, c.y);
    else if (k === '-' || k === '_') scaleAbout(1.5, 1.5, c.x, c.y);
    else if (k === '0') set({ zoom: null });
    else if (k === 'p' || k === 'P') setPanMode(!panMode);
    else if (k === 'ArrowLeft') shift(-0.2, 0); else if (k === 'ArrowRight') shift(0.2, 0);
    else if (k === 'ArrowUp') shift(0, 0.2); else if (k === 'ArrowDown') shift(0, -0.2);
    else return;
    ev.preventDefault();
  });
  $('zoom-in').addEventListener('click', () => { const r = geom.rg; scaleAbout(0.67, 0.67, (r.x[0] + r.x[1]) / 2, (r.y[0] + r.y[1]) / 2); });
  $('zoom-out').addEventListener('click', () => { const r = geom.rg; scaleAbout(1.5, 1.5, (r.x[0] + r.x[1]) / 2, (r.y[0] + r.y[1]) / 2); });
  $('zoom-reset').addEventListener('click', () => set({ zoom: null }));
  $('zoom-pan').addEventListener('click', () => setPanMode(!panMode));
}

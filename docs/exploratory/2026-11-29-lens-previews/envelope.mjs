import fs from 'fs';
import { parse, evaluate } from '/home/claude/atlas/site/src/formula.mjs';
const D = '/home/claude/atlas/site/dist/data/';
const idx = JSON.parse(fs.readFileSync(D + 'index.json'));
const out = {};
for (const di of idx.datasets) {
  const d = JSON.parse(fs.readFileSync(D + di.file)); const cols = Object.keys(d.columns);
  const sys = {}; (d.systems || []).forEach((s) => (sys[s.system_id] = s));
  const sl = d.assumptions.filter((a) => a.adjustable && a.status === 'confirmed').map((a) => ({ ...a, comp: (a.effects || []).map((e) => ({ column: e.column, ast: parse(e.formula) })) }));
  const res = [];
  for (let i = 0; i < d.n; i++) {
    const r = {}; for (const c of cols) r[c] = d.columns[c][i];
    if (r.plotted === 'false') continue;
    const go = +r.g_obs, gb = +r.g_bar; if (!(go > 0 && gb > 0)) continue;
    const app = sl.filter((a) => a.scope === 'dataset' && (r.adjustable || '').split(';').includes(a.id));
    const s = sys[r.system_id] || {}; const sysv = {}; for (const k of Object.keys(s)) if (typeof s[k] !== 'object') sysv['system.' + k] = s[k];
    let best = { lo: [Math.log10(go / gb), gb, go], hi: [Math.log10(go / gb), gb, go] }; const ids = [];
    const n = app.length;
    for (let m = 0; m < (1 << n); m++) {
      let row = r;
      app.forEach((a, j) => { const p = (m >> j) & 1 ? a.max : a.min; if (p === undefined || p === null) return; const env = Object.assign({}, row, sysv, { p, p0: a.default }); const nx = Object.assign({}, row); for (const e of a.comp) nx[e.column] = evaluate(e.ast, env); row = nx; });
      const g1 = +row.g_obs, b1 = +row.g_bar; if (!(g1 > 0 && b1 > 0)) continue; const lr = Math.log10(g1 / b1);
      if (lr < best.lo[0]) best.lo = [lr, b1, g1]; if (lr > best.hi[0]) best.hi = [lr, b1, g1];
    }
    const at = (which) => { let row = r; for (const a of app) { const p = which === 'min' ? a.min : a.max; const env = Object.assign({}, row, sysv, { p, p0: a.default }); const nx = Object.assign({}, row); for (const e of a.comp) nx[e.column] = evaluate(e.ast, env); row = nx; } return [+row.g_bar, +row.g_obs]; };
    const amin = at('min'), amax = at('max');
    res.push({ amin, amax, sid: r.system_id || null, gb, go, r: r.r_kpc === null || r.r_kpc === '' ? null : +r.r_kpc, lo: best.lo, hi: best.hi, n_assump: n, ids: app.map((a) => a.id) });
  }
  out[d.key] = { name: d.short || d.key, rows: res, sliders: sl.map((a) => [a.id, a.scope, a.min, a.default, a.max]) };
}
fs.writeFileSync('/tmp/lens/envelope.json', JSON.stringify(out));
for (const [k, v] of Object.entries(out)) console.log(k, v.rows.length, JSON.stringify(v.sliders));

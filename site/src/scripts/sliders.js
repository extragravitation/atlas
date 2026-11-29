// Wires the assumption sliders on a page to the shared state. Dataset-wide sliders set one value
// for the dataset; per-system sliders set a value for the system named in data-system.
import { state, setGlobal, setPer, onChange } from './state.js';
import { fmtParam } from './ui.js';

export function wireSliders(root = document) {
  const els = [...root.querySelectorAll('.slider[data-key]')];
  const sync = () => {
    for (const el of els) {
      const input = el.querySelector('input'), out = el.querySelector('output');
      const def = +el.dataset.def, kind = el.dataset.kind;
      const v = el.dataset.scope === 'system' ? ((state.per[el.dataset.system] || {})[el.dataset.id] ?? def) : (state.global[el.dataset.key] ?? def);
      if (document.activeElement !== input) input.value = v;
      out.textContent = fmtParam({ unitKind: kind }, v);
      const changed = Math.abs(v - def) > 1e-12;
      el.classList.toggle('changed', changed);
      const rs = el.querySelector('.slreset'); if (rs) rs.hidden = !changed;
    }
    // Groups (map): how many of their sliders are away from the default.
    root.querySelectorAll('.slgroup').forEach((gp) => {
      const n = gp.querySelectorAll('.slider.changed').length, c = gp.querySelector('.slcount');
      if (c) c.textContent = n ? `${n} changed` : '';
    });
  };
  for (const el of els) {
    const input = el.querySelector('input'), def = +el.dataset.def;
    const reset = el.querySelector('.slreset');
    if (reset) reset.addEventListener('click', () => {
      if (el.dataset.scope === 'system') setPer(el.dataset.system, el.dataset.id, def, def);
      else setGlobal(el.dataset.key, def, def);
    });
    // While dragging, the map shows each moved point's default place (map.js).
    const sliding = (on) => { if (on) document.body.dataset.sliding = '1'; else delete document.body.dataset.sliding; window.dispatchEvent(new Event('atlas-sliding')); };
    input.addEventListener('pointerdown', () => sliding(true));
    for (const ev of ['pointerup', 'pointercancel', 'change', 'blur']) input.addEventListener(ev, () => { if (document.body.dataset.sliding) sliding(false); });
    input.addEventListener('input', () => {
      const v = parseFloat(input.value);
      if (el.dataset.scope === 'system') setPer(el.dataset.system, el.dataset.id, v, def);
      else setGlobal(el.dataset.key, v, def);
    });
  }
  onChange(sync);
  sync();
}

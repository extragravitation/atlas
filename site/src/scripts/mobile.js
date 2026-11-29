// Phone "Explore" screen for the map: a full-screen view that does not scroll. The chart fills the
// top of the screen and the controls sit in a fixed area below it, so every change is seen as it is
// made. The rail's own sections (and their handlers) are moved in, never copied, and go back on close.
// Opened from the Explore button on the phone page, or with #explore in the address; the phone's Back
// button closes it.
import { state, onChange, save, set, setGlobal } from './state.js';
import { plain, sliderIndex, fmtParam } from './ui.js';

const $ = (id) => document.getElementById(id);
const PHONE = '(max-width: 760px)';
const NOTES = { points: 'pick-note', colours: 'colkey' };

let homes = [];
let active = 'points';
let open = false;

function moveInto(node, target) {
  if (!node) return;
  homes.push([node, node.parentNode, node.nextSibling]);
  target.appendChild(node);
}

function clampNotes(root) {
  root.querySelectorAll('p.small').forEach((p) => {
    if (p.dataset.clamp) return;
    p.dataset.clamp = '1'; p.classList.add('clamp'); p.tabIndex = 0; p.setAttribute('role', 'button'); p.setAttribute('aria-expanded', 'false');
    const t = () => { const o = p.classList.toggle('open'); p.setAttribute('aria-expanded', String(o)); };
    p.addEventListener('click', t); p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
  });
}

function fit() {
  // Size the chart to the space between the top bar and the controls.
  if (!open) return;
  const box = $('figbox'), bar = $('xbar'), zoom = document.querySelector('#figbox .zoombar'), lens = $('lensbar');
  const avail = window.innerHeight * 0.58 - (bar ? bar.offsetHeight : 44) - (lens ? lens.offsetHeight + 4 : 0); // the zoom buttons float over the plot in Explore
  box.dataset.maxh = String(Math.max(160, Math.round(avail)));
  window.dispatchEvent(new Event('atlas-theme')); // redraw at the new size
}

function enter() {
  if (open) return;
  open = true;
  const sheet = $('msheet'), panels = $('mpanels');
  panels.innerHTML = '';
  for (const b of sheet.querySelectorAll('[data-mtab]')) {
    const key = b.dataset.mtab, panel = document.createElement('div');
    panel.className = 'mpanel'; panel.dataset.panel = key; panel.setAttribute('role', 'tabpanel');
    panels.appendChild(panel);
    moveInto(document.querySelector(`.rail [data-tab="${key}"]`), panel);
    if (NOTES[key]) moveInto($(NOTES[key]), panel);
    if (key === 'system') moveInto(document.querySelector('.layout > .card'), panel);
  }
  clampNotes(panels);
  document.body.classList.add('explore');
  sheet.hidden = false; $('xbar').hidden = false;
  select(active);
  summary();
  requestAnimationFrame(fit);
}

function leave() {
  if (!open) return;
  open = false;
  for (const [node, parent, next] of homes.reverse()) parent.insertBefore(node, next && next.parentNode === parent ? next : null);
  homes = [];
  document.body.classList.remove('explore');
  $('msheet').hidden = true; $('xbar').hidden = true;
  delete $('figbox').dataset.maxh;
  save(); // keep the address in step with the settings chosen in Explore
  window.dispatchEvent(new Event('atlas-theme'));
}

function select(key) {
  active = key;
  document.querySelectorAll('[data-mtab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.mtab === key)));
  document.querySelectorAll('.mpanel').forEach((p) => { p.hidden = p.dataset.panel !== key; });
  const panels = $('mpanels'); if (panels) panels.scrollTop = 0;
  if (key === 'system') window.dispatchEvent(new Event('atlas-theme'));
}

// What the chart is based on, in words: lens, points, datasets, colours and assumptions (changed
// ones named with their values). Shown above the chart and in the Explore top bar.
export function describe() {
  const P = plain(), idx = sliderIndex();
  const lens = { obs: P ? 'pull view' : 'Acceleration lens', ratio: P ? 'ratio view' : 'Ratio lens', mass: P ? 'mass view' : 'Mass lens', rad: P ? 'distance view' : 'Scale lens', speed: P ? 'speed view' : 'Speed lens', env: P ? 'assumptions view' : 'Envelope lens', sys: P ? 'how-measured view' : 'Systematics lens' }[state.view] || state.view;
  const pick = { all: P ? 'every point' : 'every measurement', outer: P ? 'one per galaxy, farthest point' : 'one per system, outermost radius', light: P ? 'one per galaxy, same relative size' : 'one per system, 2 × half-light radius' }[state.pick];
  const total = document.querySelectorAll('.rail [id^="ds-"], .mpanel [id^="ds-"]').length || 3, on = total - state.hide.length;
  const data = on === total ? (P ? 'all datasets' : `${total} of ${total} datasets`) : `${on} of ${total} datasets`;
  const col = ((document.querySelector('#colsel option:checked') || {}).textContent || 'Dataset').replace(/ \(.*\)$/, '').toLowerCase();
  const changed = Object.entries(state.global).map(([k, v]) => { const it = idx.find((x) => x.key === k); return it ? `${P ? it.label_p : it.label_t} ${fmtParam(it, v)} (changed)` : null; }).filter(Boolean);
  const per = Object.keys(state.per).length;
  if (per) changed.push(`${per} system${per > 1 ? 's' : ''} adjusted on ${per > 1 ? 'their' : 'its'} own page`);
  const assum = changed.length ? changed.join(', ') : (P ? 'assumptions as published' : 'assumptions at the sources’ defaults');
  return `${lens} · ${pick} · ${data} · ${P ? 'coloured by' : 'colours by'} ${col} · ${assum}${state.zoom ? (P ? ' · zoomed in' : ' · zoomed') : ''}`;
}

// What differs from the default view, as chips: each says what changed and clears it with one tap.
// The lens is not a chip (its tabs sit right under this line).
function changes() {
  const P = plain(), idx = sliderIndex(), out = [];
  const pick = { outer: P ? 'One per object: farthest point' : 'One per system: outermost', light: P ? 'One per object: same relative size' : 'One per system: 2 × half-light' }[state.pick];
  if (pick) out.push([pick, { pick: 'all' }]);
  const total = document.querySelectorAll('.rail [id^="ds-"], .mpanel [id^="ds-"]').length || 6;
  if (state.hide.length) out.push([`${total - state.hide.length} of ${total} datasets`, { hide: [] }]);
  if (state.col !== 'dataset') { const col = ((document.querySelector('#colsel option:checked') || {}).textContent || state.col).replace(/ \(.*\)$/, ''); out.push([(P ? 'Coloured by ' : 'Colour: ') + col.toLowerCase(), { col: 'dataset' }]); }
  for (const [k, v] of Object.entries(state.global)) { const it = idx.find((x) => x.key === k); if (it) out.push([`${P ? it.label_p : it.label_t} ${fmtParam(it, v)}`, () => setGlobal(k, it.default, it.default)]); }
  const per = Object.keys(state.per).length;
  if (per) out.push([`${per} system${per > 1 ? 's' : ''} adjusted on ${per > 1 ? 'their' : 'its'} own page`, { per: {} }]);
  if (state.zoom) out.push([P ? 'Zoomed in' : 'Zoomed', { zoom: null }]);
  return out;
}

function summary() {
  const text = describe();
  const a = $('msum'), b = $('showing-text');
  if (a) a.textContent = text;
  if (!b) return;
  const list = changes(), P = plain();
  if (!list.length) { b.textContent = window.matchMedia(PHONE).matches ? (P ? 'the starting view' : 'default view') : (P ? 'The starting view: every point, all datasets, as published.' : 'Default view: every measurement, all datasets, sources’ defaults.'); return; }
  b.innerHTML = '';
  const apply = (act) => (typeof act === 'function' ? act() : set(act));
  list.forEach(([label, act]) => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'chip';
    c.setAttribute('aria-label', `${label}: clear`); c.innerHTML = `<span></span><span aria-hidden="true">✕</span>`; c.firstChild.textContent = label;
    c.addEventListener('click', (e) => { e.stopPropagation(); apply(act); });
    b.appendChild(c);
  });
  if (list.length > 1) {
    const r = document.createElement('button'); r.type = 'button'; r.className = 'chip chip-all'; r.textContent = P ? 'Back to the start' : 'Reset all';
    r.addEventListener('click', (e) => { e.stopPropagation(); set({ pick: 'all', hide: [], col: 'dataset', global: {}, per: {}, zoom: null }); });
    b.appendChild(r);
  }
}

export function mobilePanel() {
  const sheet = $('msheet'); if (!sheet) return;
  document.body.classList.add('has-showing'); // the chips below the title replace the site-wide changes bar on the map
  const mq = window.matchMedia(PHONE);
  document.body.classList.toggle('touch', window.matchMedia('(pointer: coarse)').matches);
  sheet.querySelectorAll('[data-mtab]').forEach((b) => b.addEventListener('click', () => select(b.dataset.mtab)));
  const openX = () => { if (!mq.matches) return; if (location.hash !== '#explore') location.hash = 'explore'; else enter(); };
  $('explore-open').addEventListener('click', (e) => { e.stopPropagation(); openX(); });
  $('showing').addEventListener('click', openX);
  const close = () => { if (!open) return; if (location.hash === '#explore') history.back(); else leave(); };
  $('explore-close').addEventListener('click', close);
  // Esc closes (keyboards); swiping the panel's handle or tab row down closes (touch).
  document.addEventListener('keydown', (e) => { if (open && e.key === 'Escape') { e.preventDefault(); close(); } });
  let drag = null;
  const grab = (e) => { if (!open) return; const t = e.touches[0]; drag = { y: t.clientY, x: t.clientX, dy: 0, dir: null }; sheet.style.transition = 'none'; };
  for (const el of [$('mhandle'), sheet.querySelector('.mtabs')]) if (el) el.addEventListener('touchstart', grab, { passive: true });
  sheet.addEventListener('touchmove', (e) => {
    if (!drag) return; const t = e.touches[0], dy = t.clientY - drag.y, dx = t.clientX - drag.x;
    if (!drag.dir) { if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return; drag.dir = Math.abs(dy) > Math.abs(dx) ? 'v' : 'h'; }
    if (drag.dir !== 'v') { drag = null; sheet.style.transform = ''; return; } // sideways: the tab row scrolls
    drag.dy = Math.max(0, dy); sheet.style.transform = `translateY(${drag.dy}px)`;
  }, { passive: true });
  const release = () => {
    if (!drag) return; const d = drag.dy; drag = null;
    sheet.style.transition = 'transform .2s ease-out';
    if (d > 70) { sheet.style.transform = 'translateY(100%)'; setTimeout(() => { sheet.style.transform = ''; sheet.style.transition = ''; close(); }, 180); }
    else { sheet.style.transform = ''; }
  };
  sheet.addEventListener('touchend', release); sheet.addEventListener('touchcancel', release);
  const sync = () => { if (mq.matches && location.hash === '#explore') enter(); else leave(); };
  window.addEventListener('hashchange', sync);
  window.addEventListener('popstate', sync); // Back can change the query as well as the hash

  mq.addEventListener('change', sync);
  let lastSel = state.sel;
  onChange(() => { summary(); if (open && state.sel && state.sel !== lastSel) select('system'); lastSel = state.sel; });
  window.addEventListener('atlas-layer', summary);
  window.addEventListener('resize', () => { if (open) fit(); });
  // Expandable notes: closed on phones, open on wide screens.
  const notes = () => document.querySelectorAll('details[data-more]').forEach((d) => { d.open = !mq.matches; });
  mq.addEventListener('change', notes); notes();
  sync();
  summary();
}

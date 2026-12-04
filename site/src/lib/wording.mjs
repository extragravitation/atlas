// Site-side wording corrections of released package text (D-127, from audit v4 Part B).
// Released package files are never edited: a corrected version follows at the next re-issue. Here the
// site shows the corrected wording, and every page that shows corrected text says so, with the original.
// The build fails if a listed original is no longer found, so a stale correction cannot silently persist.

const HOTGAS = "the authors' assumed hot-gas distribution";
export const WORDING = [
  { keys: ['aeg-d-kids1000-rar/v2', 'aeg-d-kids1000-rar/v3'], from: 'for the hot-gas rows, the assumed halo', to: `for the hot-gas rows, ${HOTGAS}`, finding: 'N1' },
  { keys: ['aeg-d-kids1000-rar/v2'], from: "the authors' assumed halo", to: HOTGAS, finding: 'N1' },
  { keys: ['aeg-d-kids1000-rar/v2'], from: 'plus an assumed hot-gas halo for the variant', to: `plus ${HOTGAS} for the variant`, finding: 'N1' },
  { keys: ['aeg-d-kids1000-rar/v2', 'aeg-d-kids1000-rar/v3'], from: 'hot_gas_halo', to: 'the hot-gas allowance entry', finding: 'N2', all: true },
  { keys: ['aeg-d-gc-baumgardt/v2', 'aeg-d-gc-baumgardt/v3'], from: 'systems the sources describe as being tidally disrupted recorded, not plotted', to: 'systems whose source says their rising dispersion profiles "could be due to the ongoing tidal disruption" recorded, not plotted', finding: 'N10' },
  { keys: ['aeg-d-xcop/v2', 'aeg-d-xcop/v3'], from: "g_obs from the source's non-parametric hydrostatic reconstruction", to: "g_obs from the source's hydrostatic reconstruction (the source does not say whether the released values are its non-parametric or its Einasto reconstruction; D-119)", finding: 'Q6' },
  // #178: the clause claimed that a question in draft 03c was the D-086 notice; it was cut before sending (see #178).
  { keys: ['aeg-d-xcop/v2', 'aeg-d-xcop/v3'], from: '; 03c question 5 is the D-086 notice', to: '', finding: 'record' },
  { keys: ['aeg-d-xcop/v2'], from: "(the source's non-parametric hydrostatic g_obs)", to: "(the source's hydrostatic g_obs; which reconstruction is not stated by the source, D-119)", finding: 'Q6' },
];

function walk(v, fn) {
  if (typeof v === 'string') return fn(v);
  if (Array.isArray(v)) return v.map((x) => walk(x, fn));
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = walk(x, fn); return o; }
  return v;
}

// Applies the corrections for one package to its descriptor and markdown; returns the corrections applied.
// The note shown on a page: originals that use a term the Atlas does not use as description are not repeated.
export const shownFrom = (w) => (/\bhalo|_halo/.test(w.from) ? 'wording with a term the Atlas does not use as description' : `“${w.from}”`);

export function applyWording(d) {
  const applied = [];
  for (const w of WORDING.filter((x) => x.keys.includes(d.key))) {
    let n = 0;
    const fn = (s) => { if (!s.includes(w.from)) return s; n += s.split(w.from).length - 1; return w.all ? s.split(w.from).join(w.to) : s.split(w.from).join(w.to); };
    d.dp = walk(d.dp, fn);
    d.md = walk(d.md, fn);
    if (d.measurements?.columns) d.measurements.columns = walk(d.measurements.columns, fn);
    if (d.knownIssues) d.knownIssues = walk(d.knownIssues, fn);
    if (!n) throw new Error(`wording (D-127): "${w.from}" not found in ${d.key}`);
    applied.push({ ...w, n });
  }
  d.wording = applied;
  return applied;
}

// The central galaxy's stellar mass in X-COP's g_bar uses a dynamical mass-to-light ratio (N9).
export function inventoryStatus(e) {
  const t = `${e.citation || ''} ${e.note || ''}`;
  if (/\(BCG\) stars/.test(e.component || '') && /dynamical mass-to-light/.test(t) && e.status === 'measured') return 'from a dynamical mass-to-light ratio (so partly from motions)';
  return null;
}

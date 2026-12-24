# Atlas of Extra Gravitation — Decision log (v1)

Decisions that change what the Atlas says or how it measures. Each entry gives the ruling, the reason, the main alternative rejected, and what was checked. JvH rules; Claude proposes and checks. This file is the authoritative log. A snapshot of the first eleven-plus-one rulings is kept in the project's working folder as `DECISIONS_v1.md`; new decisions are added here, by pull request.

D-001 to D-027: ruled by JvH on 2026-10-28 (week 1 of the MVP plan). From D-028 each entry also records the data seen at the time of ruling, whether the call was delegated, and JvH's reason in his own words (D-031).

---

## D-001 — Name

**Ruling.** "Atlas of Extra Gravitation" (AEG). Subtitle: "The acceleration discrepancy, from star clusters to galaxy clusters."

**Reason.** The phrase describes the observed effect (more gravitational acceleration than detected matter produces under Newtonian gravity) without naming a cause; every account agrees the effect exists. The subtitle puts the standard expert term in view.

**Alternative rejected.** "Atlas of the Acceleration Discrepancy": equally neutral, less compelling.

**Checked.** Web search (2026-10-28): no existing project or catalogue uses the name. The phrase is not standard field vocabulary (the literature uses "mass discrepancy", "missing mass", "acceleration discrepancy"); it appears only occasionally, in varied contexts. JvH confirmed the name was not drawn from his independent theoretical work.

## D-002 — Domain

**Ruling.** `extragravitation.org` as the main address, with `atlasofextragravitation.org` redirecting to it. `.com` equivalents optional, defensive only. WHOIS privacy on.

**Reason.** Short and citable. JvH's first choice, `aeg.org`, is already registered.

**Alternative rejected.** No domain until v0.1 (platform default address).

**Amended 2026-10-28.** `atlasofextragravitation.org` not registered (JvH). Citations point to the DOI, every page carries the full name beside the short domain, and it removes a renewal to maintain. `extragravitation.org` registered 2026-10-28 with Cloudflare Registrar; transfer lock on; DNSSEC active.

**Checked.** Registry RDAP lookups, 2026-10-28 ~16:15 UTC, method validated against known registered domains: `aeg.org` registered; `extragravitation.org`, `atlasofextragravitation.org`, `extra-gravitation.org`, `extragravitationatlas.org`, `extragravitation.com`, `atlasofextragravitation.com` unregistered at that time.

## D-003 — Repository owner

**Ruling.** GitHub organisation `extragravitation`; one repository `atlas` → `github.com/extragravitation/atlas`.

**Reason.** An organisation can add advisers and contributors without transfers; the name matches the domain. JvH's first choice, `github.com/aeg`, is an existing personal account.

**Alternative rejected.** Personal account with later transfer (Zenodo record and site address would start under a personal name).

**Checked.** GitHub API, 2026-10-28: `aeg` and `aeg-org` taken; `extragravitation` returned "not found" (no existing account; GitHub reservation confirmed only at creation).

## D-004 — Licences

**Ruling.**
- Atlas text and figures: CC BY 4.0.
- Code: MIT.
- Data tables produced by the Atlas: CC BY 4.0 where the source's terms allow; otherwise the source's terms govern that table, stated on its dataset page.
- Sources that may not be redistributed: linked with a checksum, never hosted, never archived on Zenodo, never committed to the repository.

**Amendment to MVP acceptance criterion 3.** Replace with: "Every source's terms are read and recorded with a hash; where a source states none, the terms of its archival copy (e.g. CDS/VizieR) apply." Permission emails are courtesy notices, not gates.

**Reason.** Attribution matters for a resource meant to be cited and for crediting source authors.

**Alternative rejected.** CC0 for data tables (drops the attribution requirement).

**Checked.** CDS terms (cds.unistra.fr/legals, read 2026-10-28): datasets with only public information are distributed under an open licence (ODbL or CC BY); VizieR data free for scientific use with citation of original authors and publisher. The specific licence of each record is to be read and recorded at package build.

## D-005 — v0.1 datasets (amended)

**Ruling.** Four packages, all proceeding without waiting for replies except where marked:

| Package | Channel | Source | Status |
|---|---|---|---|
| `aeg-d-sparc` | Dynamics (rotation curves) | SPARC, Lelli, McGaugh & Schombert 2016, AJ 152, 157; archival copy CDS J/AJ/152/157 | Proceed; courtesy notice to maintainer |
| `aeg-d-kids1000-rar` | Lensing (population averages) | Brouwer et al. 2021, A&A 650, A113; published excess-surface-density profiles | Proceed; g_obs computed by the Atlas from published profiles using the authors' documented method, labelled as such; request to authors for data points, covariance and g_bar components |
| `aeg-d-xcop` | Dynamics (X-ray hydrostatic) | X-COP public data release (masses: Ettori et al., arXiv:1805.00035; gas: Eckert et al., arXiv:1805.00034; stars: Ghizzardi et al., arXiv:2007.01084) | Proceed; see the X-COP amendment below |
| `aeg-d-clash-lensing` | Lensing (individual clusters) | CLASH: Umetsu et al. 2016, ApJ 821, 116 | **Gated**: binned surface-mass-density profiles and covariance are shown only as figures (Fig. 11); all tabulated masses are NFW fits. Requested from the authors. If not supplied by the data-package milestone, v0.1 ships without cluster-scale lensing and says so on the Methods page |

**Conditions.**
1. Each package must reproduce numbers its source published (SPARC table values; KiDS g_obs points; X-COP hydrostatic masses at R500; CLASH profiles if supplied). Tolerances are written and hash-frozen before the pipeline is run. A package that fails does not ship; the reason is published.
2. No digitising of figures.
3. The cluster stellar-mass slider takes its default from the source's adopted value and its range from the cited stellar-mass literature, read at source; sample quartiles are not used as an uncertainty range.
4. CLASH X-ray (Donahue et al. 2014) gas-mass profiles are used for g_bar of CLASH clusters if the lensing package ships.

**Reason.** Every number on the "observed" side is either measured or derived by a documented, reproducible method, with model-dependent pieces shown as assumptions. Both channels covered; scales from galaxy discs to massive clusters.

**Alternatives rejected.** (a) Original plan with CLASH required (would block v0.1 on unconfirmed data). (b) Using published NFW-based masses and modelled quantities as observations (puts one account's functional form on the observed side).

**Checked (2026-10-28, at source).** SPARC site: no licence stated, citation requested, mass-model files with baryonic contributions offered. KiDS science-data page: no licence stated; only ESD profiles released for this paper. Ettori et al. 2019: reference hydrostatic method assumes NFW; forward method assumes no potential shape; stellar mass modelled from a stellar-to-gas relation. Umetsu et al. 2016: five tables, all model-based; individual profiles reconstructed non-parametrically but tabulated nowhere. X-COP and CLASH data-release statements not found.

**Known limitation to state on the Methods page.** If CLASH lensing is not supplied, v0.1 has no lensing at cluster scale.

**Amended 2026-10-28 (X-COP), ruled by JvH.** Source readings (`docs/sources/xcop.md`) showed that Ettori et al. 2019 does not tabulate per-cluster profiles, that the public X-COP release does, and that the non-parametric profiles of Eckert et al. 2022 are not released. An interim ruling to use Eckert et al. 2022 was therefore superseded the same day. Final ruling for `aeg-d-xcop/v1`:

- g_obs: **forward-method hydrostatic masses** (no assumed shape for the mass) for all 12 clusters, from the public release.
- g_bar, gas: **measured gas mass** for all 12.
- g_bar, stars: **measured** (Ghizzardi et al. 2020) for the 7 clusters that have it, flagged `stars: measured`; for the other 5, a labelled, adjustable assumption, flagged `stars: modelled`.
- **Intracluster light**: a named assumption with its published range, read at source before use.
- The non-parametric profiles of Eckert et al. 2022 are requested from the authors; if supplied, they become `aeg-d-xcop/v2` beside v1 (D-006, D-010).

**Reason.** The least assumption-laden option the public data allow; every compromise is visible per measurement; a better source can replace it later as a new version without breaking any identifier or citation.

**Alternatives rejected.** Waiting for the authors (blocks cluster dynamics on a reply); running the authors' public code ourselves (makes the Atlas an analyst, with unreviewed choices).

## D-006 — Identifiers (permanent)

**Ruling.**
- Systems: `aeg-s-000001` (six digits, sequential, assigned once from a registry file in the repository, never reused). Names and cross-identifications stored alongside, never encoded in the ID.
- Datasets: `aeg-d-<short-name>`, versioned `/v1`, `/v2`, … A released version is never changed.
- Measurements: `aeg-d-sparc/v1/m000123` (permanent because dataset versions are immutable).
- Site releases (`v0.1`, …) are numbered separately from dataset versions.

**Reason.** Stable, neutral across catalogues, exact targets for citations and corrections.

**Alternative rejected.** Name-based IDs (`aeg-s-ngc3198`): break on naming conflicts and favour one catalogue's names.

## D-007 — Hosting

**Ruling.** Cloudflare Pages, connected to the GitHub repository, serving `extragravitation.org`.

**Reason.** Automatic preview site for every pull request (lets every change be checked rendered before merge) and an access-controlled private preview for week 3.

**Alternative rejected.** GitHub Pages (no per-PR previews; public from day one).

**Amended 2026-10-28.** Cloudflare Workers (static assets only, via Workers Builds) instead of Cloudflare Pages. When the project was created, Cloudflare's dashboard labelled Pages the "legacy Pages workflow" and defaulted new projects to Workers. Workers Builds keeps everything D-007 was chosen for: a preview for every pull request, with the preview address posted on the pull request, and optional Cloudflare Access protection. Configuration: `wrangler.jsonc` at the repository root, serving `site/public`; no server code. Starting a long-lived project on a product its vendor calls legacy would mean a migration later.

## D-008 — Reading layer and plain vocabulary

**Ruling.**
- Default layer: Technical. Switch always available on every page, labelled **Technical · Plain language**.
- The choice is remembered in the visitor's own browser and can be carried in a link (`?layer=technical` / `?layer=plain`).
- The default is a single site setting; changing it later is a one-line log entry.
- Plain-layer term: "pull from **detected** matter" (replaces "visible matter": X-ray gas and neutral hydrogen are not visible).

**Reason.** The primary audience is scientists; the plain layer remains one click away. "Plain language" is the recognised term; "Technical" describes the text rather than the reader.

**Alternative rejected.** Plain language by default.

## D-009 — Visitor analytics

**Ruling.** A cookieless, aggregate page counter: no cookies, no stored IP addresses, no personal data. Disclosed on the About page.

**Reason.** Usage evidence for the methods paper and for approaching advisers, at no cost to visitors' privacy.

**Alternative rejected.** No analytics.

## D-010 — Release rhythm

**Ruling.**
- Minor release (v0.2, …) when a meaningful addition is ready.
- Patch release (v0.1.1, …) for corrections, issued promptly.
- Every release gets a Zenodo DOI and a changelog entry.

**Alternative rejected.** Fixed quarterly calendar (makes corrections wait).

## D-011 — Outside review

**Ruling.**
- Building proceeds without advisers.
- One outside neutrality reader (an astronomer reading the text for neutrality; not a formal adviser) is sought in parallel from week 1.
- If no outside reading is complete by release, v0.1 ships labelled "not yet externally reviewed", and the review happens before v0.2.
- A shortlist of two or three advisers from different interpretive camps, each checked against their published work at source, is approached after the preview exists.

**Amendment to MVP acceptance criterion 5.** As above.

**Alternative rejected.** Approach advisers only after the preview (no outside reader possible before v0.1).

## D-012 — Default map view

**Ruling.** The map opens on the observed-against-baryonic view (g_obs against g_bar, with the 1:1 line as Newtonian gravity on detected matter). Excess and radius views one click away. The reason is published on the Methods page. The mockup is updated to match.

**Reason.** Shows the two measured quantities without transforming either; the reference line is the charter's own baseline; any account must reproduce this plot.

**Alternative rejected.** Excess against radius (scatters across scales; can read as hiding the tight relation). The mockup's former default (excess against g_bar) is also replaced.

## D-013 — Solar System reference points

**Ruling (2026-10-28).** Deferred to v0.2. They need their own sourced data package; v0.1 does not show them.

**Reason.** No unsourced points on the map (rule 2); v0.1's datasets already span the range of the map.

**Alternative rejected.** Build a small sourced package for v0.1.

## D-014 — v0.1 assumption sliders

**Ruling (2026-10-28).** The revised set in `docs/plans/MVP_PLAN_v2.md` §4:
- SPARC: stellar mass-to-light (disc; bulge), distance and inclination (each per galaxy within its published error);
- X-COP: X-ray hydrostatic bias; stellar mass of the 5 clusters without measured stars; intracluster light;
- KiDS: no sliders; the authors' ±0.2 dex stellar-mass systematic shown as a band (amended by D-021: stated in words, no band), and their released hot-gas variant as an alternative baseline;
- dropped: uniform rescaling of SPARC gas for gas beyond atomic hydrogen (molecular gas is not distributed like atomic gas, so a uniform factor is not an exact computation of a real assumption).

**Clarified 2026-10-28 (JvH), scope of each slider.** Dataset-wide (one value for every system in the dataset, as the sources adopt it): SPARC disc and bulge mass-to-light, X-COP hydrostatic bias, X-COP intracluster light (measured-star clusters only). Per system (each system only, within its own published error, set on that system's page): SPARC distance and inclination. Every page shows a list of changed assumptions with their scope and a reset for each; galaxies with per-system changes are marked on the map. The full published range of each assumption is shown separately on system pages, independent of the current setting. Recorded in the registry as the field `scope` (data standard 1.3.0).

**Plus:** each slider's effect is written once, as a formula in a restricted expression language, and executed from that same text by both the pipeline and the site; the build checks that the two agree on every measurement (`docs/data-standard.md` §6).

**Reason.** Only effects that can be computed exactly; one formula, proven identical in tests and on the site.

**Alternative rejected.** The v1 slider set; separate Python and JavaScript implementations.

## D-015 — Data standard frozen

**Ruling (2026-10-28).** `docs/data-standard.md` frozen as **version 1.0.0**, with:
- semantic versioning of the standard (patch: wording; minor: additive and backward-compatible; major: breaking);
- **ECSV** tables carrying each column's unit, data type, description and **IVOA UCD** label (UCD1+ vocabulary v1.6, 2024-12-18, validated automatically);
- namespaced extension columns (`x_<dataset>_<name>`) for source-specific extras that the core never depends on.

**Reason.** Settle the template before any data are poured into it, so released data, checks and site share one meaning per column; use the astronomy community's own table format and vocabulary so the data are interoperable; allow growth without breaking anything published.

**Alternative rejected.** Revise further before freezing; plain CSV without embedded metadata.

**Checked.** UCD list read from astropy 8.0.2's bundled copy (`EN-UCDlist-v1.6-2024-12-18`); every UCD used in the standard validated with astropy's parser against it; ECSV header written and read back with astropy.

## D-016 — SPARC reproduction test: implementation bug

**Ruling (2026-10-28, JvH accepted the recommendation).** Correct the test implementation so the frozen rule δV/V < 0.1 is applied in exact decimal arithmetic on the published two-decimal values. `REPRODUCTION.md` is unchanged. The failed first run is kept on record in `REPRODUCTION_RESULT.md`.

**Reason.** The frozen text is unambiguous; floating-point division kept two points (F568-3, ratios 10.7/107.0 and 11.7/117.0) that the rule excludes. Correcting an implementation to match its frozen specification is not re-scoring; changing the specification would be.

**Alternative rejected.** Leaving the bug in place.

## D-017 — SPARC reproduction discrepancies

**Superseded by D-019 (same day).** **Ruling (2026-10-28, JvH accepted the recommendation).** Four SPARC points (UGC00128 at 53.75 kpc; UGC07524 at 2.41 and 10.69 kpc; UGC09133 at 77.5 kpc) do not match the authors' published file. Ask the maintainer (draft to Lelli). Whether SPARC v1 ships is decided at milestone M5 with the answer in hand, not now. D-005 condition 1 ("a package that fails does not ship") is unchanged.

**Reason.** Avoid relaxing a rule immediately after seeing a failure; the site takes weeks to build, so waiting costs nothing.

**Alternative rejected.** Ship now with the four points flagged.

## D-018 — Data standard 1.1.0

**Ruling (2026-10-28, JvH accepted the recommendation).** Minor (additive) version of `docs/data-standard.md`: optional measurement columns `g_bar_stars_disk`, `g_bar_stars_bulge`; optional systems columns `inclination_deg`, `inclination_err_deg` (UCD `src.orbital.inclination`); slider formulas may reference core columns of the row's system as `system.<column>`. Every package valid under 1.0.0 stays valid.

**Reason.** Needed by D-014 (separate disc and bulge mass-to-light sliders; per-galaxy distance and inclination sliders) and found while building the first package.

**Alternative rejected.** Revise further before approving.

## D-019 — Shipping rule for packages whose reproduction test fails

**Ruling (2026-10-28, JvH).** Amends D-005 condition 1 for all packages, ruled before the KiDS and X-COP tests had run. Supersedes D-017's "decide at M5".
- A package **must** pass its conversion-integrity check exactly. Any failure there blocks it.
- A mismatch with the source's published reference **stays recorded as a failed test**; it is never redefined as a pass. In the test suite the failing checks are kept unchanged and marked as strict expected failures, and a separate test locks the discrepancy to exactly the documented set (so any new or vanished mismatch fails the build).
- Every mismatched measurement carries the flag `reproduction_mismatch` and a link to its known issue; every mismatch is listed publicly (D-020) and referred to the source.
- The dataset page states the result as failed, with the numbers.

**Applied to SPARC:** known issue #8; 4 measurements flagged; SPARC v1 may ship in v0.1.

**Reason.** The reproduction test exists to catch errors in our conversion; conversion integrity is exact. Withholding 175 galaxies over 4 documented points serves readers worse than publishing everything with the discrepancy shown, and the discrepancy is itself a finding about the sources.

**Alternative rejected.** Keep "a package that fails does not ship" (D-005 condition 1 as first ruled).

**Note (2026-10-29, D-031).** This ruling was made after SPARC's reproduction test had failed, and applied to SPARC; D-017 had said not to relax a rule immediately after a failure. The ruling stands pending the outside reader's written view (D-011, D-031). If the reader disagrees, SPARC v1 is held back from the first public release and the question is ruled again.

## D-020 — Known issues page

**Ruling (2026-10-28, JvH).** A public **Known issues** page in the site's Data section, generated at build time from GitHub Issues labelled `known-issue`. Each entry: affected dataset and measurement IDs, date found, status (open, under investigation, resolved), action, evidence. Two-way links between flagged measurements and issues. Resolved issues move to the Corrections log with the release that fixed them. Each dataset page gets a Validation panel with its reproduction result. Development work stays in public GitHub Issues and Projects, linked from About.

**Reason.** Established practice for serious data releases (e.g. Gaia "known issues", SDSS "known problems"); open problems shown openly, from a single record that cannot drift.

**Alternative rejected.** A "backlog" or "to do" page mixing project work with data reliability.

**Checked.** Label `known-issue` created; first issue opened: #8 (SPARC).

## D-021 — KiDS stellar-mass uncertainty: no band

**Ruling (2026-10-28, JvH).** Amends D-014 for KiDS. No band is drawn for the authors' ±0.2 dex stellar-mass systematic. It is stated in words on every KiDS point and on the dataset page, citing Brouwer et al. 2021 Fig. 4. The shifted-mass files are requested from the authors; if supplied, the band is added as a computed layer from them.

**Reason.** The band is not in the data release: the authors produced it by re-running the analysis with shifted stellar masses, which moves lenses between g_bar bins, so it cannot be computed exactly from the public files. An approximate shift would be "approximated for show", which the charter forbids.

**Alternative rejected.** Shift g_bar by ±0.2 dex as an approximate band.

## D-022 — X-COP assumptions: defaults and ranges

**Ruling (2026-10-28, JvH), before the X-COP conversion was run.** Applies D-014 to `aeg-d-xcop/v1`.

1. **X-ray hydrostatic bias** `xray_hse_bias`, b, with M_true = M_hydrostatic / (1 − b). Default **0**, range **0 to 0.2**, adjustable on all 12 clusters. Effect: g_obs and its errors divided by (1 − b); g_bar unchanged (gas mass comes from the gas density, not from hydrostatic balance).
   - Default: the X-COP team find about 6 % non-thermal pressure at R500 and 10 % at R200, and that hydrostatic masses "require little correction" (Eckert et al. 2019, arXiv:1805.00034).
   - Upper end: the same paper reports 1 − b = 0.85 ± 0.05 for Planck's SZ-based masses; 0.2 is that value's one-sigma edge.
2. **Intracluster light** `icl_fraction`, f, the share of total cluster starlight not counted in the measured stellar masses. Default **0**, range **0 to 0.5**, adjustable on the **7 clusters with measured stars only**. Effect: g_bar,stars divided by (1 − f), so the extra light is assumed to follow the measured stars' radial distribution (Zibetti et al. 2005 find it more concentrated; stated on the page).
   - Range: the span the stellar-mass source itself gives (Ghizzardi et al. 2020, arXiv:2007.01084): Zibetti et al. 2005, 10.9 ± 5.0 % within 500 kpc; Zhang et al. 2019, 44 ± 17 % within 1 Mpc. Zhang's figure includes the central galaxy, which the measured masses already count, so 0.5 is generous.
3. **Modelled stars, 5 clusters** (A1644, A2255, A3158, A3266, RXC1825) `stars_cluster_modelled`. The default follows Ettori et al. 2019 (arXiv:1805.00035 §5): an NFW-shaped cumulative profile with concentration 2.9 (Lin et al. 2004, arXiv:astro-ph/0402308, from galaxy number counts with the central galaxy excluded, defined relative to r200, which Ettori's Table 1 gives per cluster), normalised so that M★(<R500) / M_gas(<R500) = 0.39 (M500 / 10¹⁴ M☉)^−0.84 (Gonzalez et al. 2013). M500 and R200 are Ettori Table 1's hydrostatic values and are not recomputed under the bias slider. **Status draft, no slider ("disabled until read")**: the slider is switched on only after Gonzalez et al. 2013 has been read at source for the relation's scatter and for whether its stellar masses include the central galaxy and intracluster light. Rows carry `stars_status = modelled`.

**Reason.** Defaults are the source team's own; ranges are the spans the cited literature gives, read at source. Nothing ships switched on whose range has not been read.

**Alternatives rejected.** Range 0 to 0.3 for the bias (beyond what any cited X-COP or Planck figure supports); intracluster light on all 12 clusters (the modelled-star prescription may already include it); a modelled-stars slider from sample quartiles (forbidden by D-005 condition 3).


## D-023 — Modelled stars: ship only where the model is validated

**Ruling (2026-10-28, JvH), before the test was run.** The modelled-star profile (D-022 item 3) excludes the central galaxy, so near the centre it under-predicts g_bar and inflates g_obs/g_bar for the 5 modelled clusters. The prescription is tested where the truth is known: applied to the 7 clusters with measured stars, it must reproduce their g_bar within 10 % (median of the absolute deviation over the clusters, as a function of r/R500). Modelled rows ship only within the validated range of r/R500. Exact procedure frozen in `data/packages/aeg-d-xcop/v1/MODEL_TEST.md` (hash in `sources.json`); outcome in `MODEL_TEST_RESULT.md`; the dataset page explains the cut.

**Reason.** A model artefact must not sit on the map as an observation; the cut is set by data, by a rule fixed before the comparison was made. The 10 % is a judgement call, inside the hydrostatic-bias range already allowed (0 to 20 %).

**Alternatives rejected.** A fixed inner radius chosen after the star fractions had been seen (post hoc); shipping every row with the problem stated in words (leaves an artefact on the map).

**Result (first run, 2026-10-28).** Validated range r/R500 = 0.145 to 1.38; inside 0.145 R500 the prescription misses the measured clusters' g_bar by up to 74 %, outside 0.2 R500 by 4 % or less (median). 204 modelled rows removed (innermost kept radius 153–212 kpc); 861 measurements ship. Details: `MODEL_TEST_RESULT.md`.


## D-024 — Scope of v0.1: add groups, globular clusters and dwarf spheroidals

**Ruling (2026-10-28, JvH).** The public v0.1 release waits until it also covers:
- **galaxy groups** (candidate: X-GAP, Eckert et al. 2024, arXiv:2403.17145; release status to be read at source), filling the range between single galaxies and massive clusters;
- **globular clusters** (candidate: Baumgardt & Hilker 2018, arXiv:1804.08359; VizieR J/MNRAS/478/1520), which include systems where Newtonian gravity on detected matter is expected to suffice;
- **dwarf spheroidal galaxies** (source to be identified), the individual systems with the lowest g_bar.

Systems supported by random motions need a ruled method before any of their data are converted (D-025, to come; leading candidate: a mass estimator at the half-light radius, Wolf et al. 2010, to be read at source). Measured velocity dispersions, not masses fitted with simulations, form the observed side (the principle of D-005). If X-GAP has not released usable profiles, alternatives are brought to JvH; the other two do not wait on groups. Wide binary stars are left to v0.2 with their own method ruling. Meanwhile the site is built on the three existing datasets and previewed privately.

**Reason.** An atlas that shows only systems with large extra pull answers its question before asking it: the test to pass must include systems where no extra pull is expected, the most extreme low-acceleration systems, and more than one kind of system. Delay is acceptable; a biased first release is not.

**Alternative rejected.** Ship v0.1 with three datasets and state the gap (faster, but the first public picture would rest almost entirely on rotating disc galaxies).

**Backlog.** Issues #21 (groups), #22 (method, D-025), #23 (globular clusters), #24 (dwarf spheroidals).


## D-025 — From velocity dispersion to g_obs

**Ruling (2026-10-29, JvH).** JvH: "Please Rule as A for v1.0, with C held as a labelled overlay to add after v1.0." Not blind: ruled after Claude's weighing of the options (D-031 item 4; the next method ruling is to be made blind). JvH's criteria: "We want usefulness, but can't be seen to be unscientific and we don't want to invite too much scrutiny."
1. **v1.0 uses the half-light-radius estimator** (Wolf et al. 2010, arXiv:0908.2995): M(<r½) = 3 σ²_los r½ / G, so g_obs = 3 σ²_los / r½ at the 3D half-light radius r½; g_bar = G (½ L Υ★) / r½², with gas added where measured (D-034, D-035). One point per system, for globular clusters, dwarf spheroidal and ultra-faint galaxies, and dispersion-supported early-type galaxies where applicable.
2. **Sub-choices.**
   - σ is the source's global or luminosity-weighted line-of-sight dispersion. Where a source gives only a profile and no global value, the system is recorded but not plotted (computing one would be new analysis).
   - r½ is taken from the source; where only the projected half-light radius is given, the conversion is registered as an assumption with its source.
   - Upper limits on σ are plotted as limits.
   - A flag records whether the source states multi-epoch screening for binary stars.
   - Systems the source itself describes as tidally disturbed or out of equilibrium go to the exclusion register with the quotation.
   - Assumptions registered: spherical symmetry, dynamical equilibrium, the estimator, the radius conversion, the stellar mass-to-light ratio (default and range read at source).
3. **After v1.0:** sources' own published dynamical profiles or masses (Jeans or N-body fits) are added as a labelled overlay, with `model_dependence`, never in the default view, under rules ruled then.
4. **Never:** Jeans modelling run by the Atlas itself.

**Reason.** The estimator is the standard published method, chosen by its authors for its insensitivity to velocity anisotropy at r½; it covers nearly every known system, including those with only a global dispersion or an upper limit, with the fewest added assumptions, and the Atlas performs no modelling. Atlas-run Jeans modelling would break "describe, never analyse" and depend on the anisotropy assumption; sources' fitted profiles are heterogeneous and often assume a halo shape, so they are deferred to a labelled overlay.

**Alternatives rejected.** Atlas-run Jeans modelling (B); sources' results only (C alone); both at once for v1.0 (D, deferred in two stages instead); dispersions only, with no g_obs (E: omits the lowest-acceleration systems and the controls).

**Data seen at the time of ruling.** As D-035; the A0, A3 and A5 searches had started (metadata only); no candidate dataset examined for results or plotted.

## D-026 — No fitted relation on the map in v0.1

**Ruling (2026-10-28, JvH).** The map draws the data and the line g_obs = g_bar (Newtonian gravity on detected matter) only. No fitted relation (for example the published radial-acceleration fitting function) is drawn in v0.1. A fit may return later as a sourced Pattern entry, clearly labelled and switched off by default.

**Reason.** A fitted curve on the default view tells readers what the pattern "is" before they have looked; the data and the Newtonian baseline say enough on their own.

**Alternative rejected.** Show a published fit as an optional overlay from v0.1.

## D-027 — Map display defaults

**Ruling (2026-10-28, JvH).** Readers choose how the data are drawn; every choice is kept in the shareable address.
- Marks: **points by default**; tracks (each system's points joined in order of radius) or both on request. Selecting a point highlights its whole system in every mode.
- Error bars: **off by default** on the map, one click to show; every uncertainty is shown on hover and on the system page.
- Colour by dataset by default; by method or source class label on request; continuous properties only with continuous scales.
- A density layer for when the number of points makes overplotting unreadable.
- Theme: **dark by default**; light on the reader's choice, remembered in their browser. (JvH, 2026-10-28, after the prototype; supersedes "follow the system setting".)
- Filter by type in one click: selecting a type in the legend shows only that type; selecting it again shows everything.
- Selection: no system is selected on arrival; selecting one draws its measurements joined in order of radius, labelled with its name, with a clear-selection control.
- The legend states the weighting in words (for example "X-COP: 861 points from 12 clusters").
- Display options never change which measurements appear or their values; flagged points stay visible, with their rings, in every mode.
- Not a display option: one point per system (needs a rule for the representative radius, which is a method choice for a separate ruling).

**Reason.** Points are the most literal picture (one mark per packaged measurement) and the easiest to read; tracks show where in each system the extra pull appears; stating the weighting stops a few densely sampled systems from reading as a population.

**Alternative rejected.** Tracks or error bars on by default (harder to read at 4 300 points).

## D-028 — Taxonomy, selection protocol and release gate

**Ruling (2026-10-29).** Delegated: JvH asked "As a good scientist, what do you recommend?" and approved the recommendation ("Proceed"). JvH's reason: "We need non-bias, but at the same time we need compelling and useful." Earlier in the same discussion: "It's of huge advantage to have all the types accounted for and all data gathered."
1. **Taxonomy.** The first public release covers the kinds of system in `docs/plans/TAXONOMY.md` (A0 Solar System to A10 colliding clusters). Kinds are defined by morphology and composition, never by the tracer or by g_obs; rotational support (v/σ) and dynamical state are continuous properties. Kinds organise coverage and navigation only, never the presentation of findings.
2. **Selection protocol, written before any new data are converted** (TAXONOMY §6): eligibility criteria per cell; a fixed search protocol with a logged record of what was found, screened and excluded and why; every eligible dataset included by default, with a pre-written ranking where a choice is unavoidable; eligibility decided on metadata only, with no g_obs–g_bar plot of a candidate before; a public deviations register.
3. **Gaps.** A cell is a documented gap only if the logged search found no eligible public data, or a data request has gone unanswered for 8 weeks. "Method not yet ruled" is never a reason: every method ruling a cell needs has a deadline before the data-freeze date.
4. **Freeze.** The taxonomy and protocol are frozen by hash and deposited on Zenodo for an outside timestamp before any new conversion. The outside reader is asked to review them first; if none has replied within 4 weeks, they are deposited and the page says so. A data-freeze date is set in the protocol; later finds go to the next version.
5. **Release gate.** The first public release, named **v1.0**, is published when every cell is a package or a gap under 3, and these are live: a control where Newtonian gravity on detected matter is expected to suffice (Solar System as a limit; globular clusters); the lowest-g_bar individual systems (dwarf spheroidals and ultra-faint dwarfs); at least one galaxy kind other than rotating discs; both channels; at least two lenses (D-030); the cross-check status and the coverage report on continuous axes. Previews before v1.0 are unnumbered. Amends the charter's "launch v0.1 quickly", the D-010 rhythm before v1.0, and the master-plan roadmap; extends D-024.
6. **Scope.** The Solar System is included as a limit on anomalous acceleration, not as a point. Wide binaries are included as a case study of each team's published results (they give no per-system g_obs). Open clusters are included as a kind and may end as a gap.
7. **Contested single objects** (NGC 1052-DF2 and -DF4, AGC 114905, Abell 520, wide binaries) are case studies that present each side's published values as named alternatives, neither as the default.
8. **Projection.** Lensing (projected) and dynamics (3D) are compared like with like; per dataset, the baryons are projected rather than the lensing deprojected, where the baryon data reach far enough.
9. **Stellar mass-to-light** for star clusters and dwarfs: default and range from the stellar-population literature, read at source, adjustable per kind.

**Reason.** A first public picture built on a few kinds answers the Atlas's question before asking it; fixing the selection rules before conversion, with an outside timestamp, makes the choice of data independent of what the data show; gap rules with deadlines bound the work without leaving an escape hatch; the minimum set guarantees the controls and extremes that make the picture fair.

**Alternatives rejected.** Release on the three datasets now (D-024); release only when every cell is filled (unbounded); a minimum set alone without accounting for every kind (JvH wants all kinds accounted for).

**Data seen at the time of ruling.** The three v1 packages and their results; the exploratory stress test of 2026-10-28; the source survey (metadata, abstracts and data pages; nothing converted); two AI methodology reviews (`docs/reviews/2026-10-29-methodology.md`).

## D-029 — Data standard 2.0: observables first

**Ruling (2026-10-29).** Delegated, as D-028. Data standard 2.0.0, as specified in `docs/plans/DATA_STANDARD_2_PROPOSAL.md` (revised 2026-10-29):
- Packages record the observables the source releases machine-readable, with the chain of processing steps from data to each quantity (a ladder per tracer), and link every g_obs and g_bar to them. Where a source releases only inferred quantities, the package says so.
- Every inference step is a registered assumption with a role (observed inference, baryonic inference, selection), adjustable or not; the background cosmology is registered where it enters (e.g. Σ_crit in lensing).
- A `model_dependence` label on each measurement: none; parametric on a thermodynamic or projected observable; parametric on the total mass. All are included, labelled and filterable. Masses derived from scaling relations are excluded (circular).
- A `limit` column (none, upper, lower) on g_obs and observables.
- Required records: selection criteria (`x_selection`) and the baryon inventory (`x_baryon_inventory`, including components known to exist but not measured).
- Cross-identifications record whether two datasets use independent data; a frozen precedence rule sets which dataset the default map shows; cross-checks use independent pairs only. A public register lists systems excluded by a source or by the Atlas, with reasons.
- Licence recorded per source record; derived tables follow share-alike terms where a source requires them (e.g. ODbL).
- Frozen tests compare at the observable level where the source releases observables.
- The standard text is written into `docs/data-standard.md` and frozen before the first 2.0 package. New packages follow 2.0.0. The three v1 packages are not re-issued before v1.0 (they keep their observables as extension columns); they are re-issued afterwards. "Frozen" means no non-patch change for 30 days, except by a decision naming the package it blocks.

**Reason.** g_obs and g_bar are inferences whose steps include assumptions not every account shares; keeping the observables lets any account be checked against the data rather than against the Atlas's conversion. The model-dependence label replaces an exclusion rule that could not be applied evenly (it would have excluded KiDS's isothermal deprojection and X-COP's fitted pressure forms).

**Alternatives rejected.** Keep 1.x with optional observables (record stays framework-dependent); exclude fits that assume a total-mass shape (uneven, see Reason); re-derive every g_obs uniformly from raw data (replaces the sources' expertise; outside "describe, never analyse").

**Data seen at the time of ruling.** As D-028.

## D-030 — Layers, lenses and stance

**Ruling (2026-10-29).** Delegated, as D-028.
1. **Stance.** The Atlas is **cause-agnostic and reference-explicit**: it describes observed quantities against a declared reference calculation (Newtonian gravity on detected baryons; General Relativity for the lensing conversion), registers every step, and keeps the observables so any account can bypass the reference. "Theory-neutral" is not used. (The project description on claude.ai is JvH's to update.)
2. **Five layers, each with its own rules.** (1) The record: data packages; strictest; nothing interpretive. (2) Lenses: several views of the same data, equal standing, each labelled with the tradition its framing comes from. (3) Patterns: descriptive regularities and where they fail, with strength, scope, exceptions and what would overturn them, judged by criteria frozen before the data they cite are added. (4) Accounts and tests: each account presented from its proponents' published claims in the same template; a test ledger open to frozen predictions deposited by anyone before new data are converted, results posted pass or fail. (5) Exploration: open, labelled exploratory, never cited as a finding.
3. **Lenses for v1.0:** acceleration (g_obs against g_bar; default per D-012), mass (enclosed dynamical against baryonic mass), surface density, scale (radius), speed (rotation curves). Methods states that the acceleration plane comes from the radial-acceleration-relation tradition and the mass view from the dark-matter tradition.
4. **Symmetry.** Before publishing any lens, pattern or account page: would a proponent of each account call it fair? The outside reader and advisers are asked exactly that. Where the discrepancy is absent is shown as prominently as where it is present.
5. **Display of uncertainty:** shifts on both axes from shared assumptions (distance, inclination, mass-to-light) drawn from the registry formulas; limits as arrows; stacked bins with a mark style distinct from single systems.

**Reason.** Respect for neutrality comes from rigour in the record and symmetry in presentation, not from showing less; plural lenses answer the objection that any single plane carries a tradition; an open test ledger makes "the test to pass" literal and gives every camp a reason to engage.

**Alternatives rejected.** One privileged view (carries one tradition); no patterns or accounts until after v1.0 (safe but not compelling, and the charter calls for a confrontations section).

**Data seen at the time of ruling.** As D-028.

## D-031 — Process safeguards

**Ruling (2026-10-29).** Delegated, as D-028. Responds to the methodology review.
1. From D-028, every decision records the options as proposed, the recommendation, whether the call was delegated, JvH's reason in his own words, and the data seen at the time of ruling.
2. A rule changed after a result is known applies only to later cases, unless the outside reader agrees in writing. D-019 carries a note to this effect.
3. **Blind second reading.** Every number entering a package is read a second time at source by an independent session or a person, with a quote and its location; disagreements are logged in the package.
4. ~~For at least one in three method decisions, JvH rules before seeing Claude's recommendation; the log records which.~~ Replaced by D-040 (2026-10-29): every decision records who proposed it and, for proposals not his own, whether JvH adopted, amended or overruled them.
5. Outside review (D-011) is brought forward: the outside reader is asked to review the D-028 protocol and D-030 before the protocol is deposited.
6. AI reviews are labelled as such and never presented as outside review.

**Reason.** The log shows a rule relaxed after a failure (D-017, D-019); most rulings so far accepted Claude's recommendations; AI readings had no independent check. These steps make the process auditable from outside.

**Alternative rejected.** Rely on the repository history alone (shows what changed, not what was known when).

**Data seen at the time of ruling.** As D-028.

## D-032 — Outside review when v1.0 is complete; full preview site before data requests

**Ruling (2026-10-29, JvH; not delegated).** In his words: "We will delay (at risk) the outside reader - this will happen when v1 is complete. I also want to fully create the site in the absence of data requests, and this way I can forward the site url WITH the request emails so that respondents can see what we are doing."
1. The outside review (D-011) takes place when v1.0 is complete, before it is published. Amends D-028 item 4 (the taxonomy and selection protocol are frozen and deposited on Zenodo without outside review; the timestamp still precedes any new conversion) and D-031 item 5. The D-019 note stands until the review.
2. **Risk accepted.** The protocol and the method rulings are frozen without outside review. A flaw found by the reviewer after conversion is corrected as a logged deviation (TAXONOMY §6.7) and may require the selection to be re-run for the affected cells; the release waits for that.
3. The site is built out on the three existing datasets before the data requests are sent, and its address goes with the requests.

**Implementation (Claude; JvH may overrule).** Until v1.0, extragravitation.org serves the preview, marked on every page as a pre-release preview, not yet reviewed, and excluded from search engines. The pull-request previews remain for review of changes.

**Reason (JvH).** Respondents can see what the data will be used for; the outside reader reviews a complete v1.0 rather than a plan.

**Alternative rejected.** Outside review of the protocol before it is frozen (D-028 as first ruled; slower, and no reader is yet in place).

**Data seen at the time of ruling.** As D-028.

## D-033 — Scope in cosmic time; systematics checks; plot builder deferred

**Ruling (2026-10-29, JvH; on Claude's recommendation, not delegated).** JvH: "record D-033 as recommended and run the high-redshift source survey."
1. **Lenses stay framings of the comparison** (D-030). Redshift is a property of a system, not a lens.
2. **Redshift or distance in the record.** Data standard 2.0 requires, for every system, the redshift or distance as the source gives it (with its method), and for every stacked bin the lenses' redshift distribution or range as released.
3. **Coverage report.** The coverage report on continuous axes (TAXONOMY §5b) includes distance or redshift, and states plainly that the current data describe the nearby universe.
4. **Systematics checks.** The map can colour every measurement by a property its source gives (inclination, distance method, the source's quality flag, distance, redshift). If the comparison were affected by the property, colours would separate at fixed g_bar. No fit is made and no pass or fail is claimed; measurements without the property are shown faint and counted.
5. **Cosmic epoch is a documented gap for v1.0.** High-redshift sources (z ≳ 0.3) are surveyed under the same protocol; the cell is declared a gap for v1.0 with the reason, and filled after v1.0 if eligible data exist.
6. **The general plot builder** (any source property against any other) is deferred until after v1.0 and, when built, lives in the exploration layer.

**Reason.** Honest scope (the Atlas is local) and visible systematics checks are cheap and are what a referee looks for first; evolution with cosmic time is scientifically valuable but expensive to fill, because high-redshift baryon inventories often rely on scaling relations; a general builder invites patterns found by chance.

**Alternatives rejected.** Redshift as a lens (wrong category; with current data it would read as "no evolution" when there is no reach in time); filling the high-redshift cell before v1.0 (likely months of delay).

**Data seen at the time of ruling.** As D-028, plus the distance and redshift ranges of the three packages.

## D-034 — Measured, modelled, absent: what each baryon status means

**Ruling (2026-10-29, JvH; on Claude's recommendation, not delegated).** JvH: "agreed". Clarifies D-029 and the status columns of the data standard.
- **Measured:** the component's distribution is observed in that system: starlight, the 21 cm line, CO or [CI] line emission, X-ray emission. The conversion from what is observed to mass is a registered assumption, adjustable where a published range exists: stellar mass-to-light ratio, the CO-to-molecular-gas conversion factor α_CO or the [CI] abundance, the helium factor, and line ratios when a higher CO transition is observed.
- **Modelled:** the component is not observed in that system and is inferred from other properties: scaling relations (e.g. gas fraction against stellar mass), fractions taken from simulations, or an assumed profile shape (e.g. X-COP's modelled stars, D-022).
- **Absent:** not included in g_bar.
Defaults and ranges for any conversion factor are read at source before a package uses them.

**Reason.** Treating line-derived gas as modelled while starlight with an assumed mass-to-light ratio counts as measured would be inconsistent and would penalise some kinds of galaxy over others. Registering the conversion factor with its published range lets readers see how much a result depends on it.

**Alternative rejected.** Count any component that needs an assumed conversion factor as modelled (inconsistent with stars; would mark almost every gas and stellar component as modelled).

**Data seen at the time of ruling.** As D-033, plus the high-redshift survey (`docs/sources/survey-highz-2026-10-29.md`) and Umetsu et al. 2016 read at source (per-cluster binned convergence profiles shown in figures only; no data release stated).

## D-035 — Flexible inclusion with evidence tiers

**Ruling (2026-10-29).** JvH agreed to (a), (b), (d) and (e) as recommended, and delegated (c): "rule on c as to be the most flexible while being scientifically rigorous." His concern: "our criteria might be so restrictive that we'll have trouble finding enough data."
- (a) **No minimum number of systems** for a cell; N is shown with every dataset.
- (b) **Tables printed in papers are eligible** (tier 2), transcribed twice independently and reconciled.
- (c) **Digitised figures are eligible** (tier 3) in any cell where no tier 1 or 2 data exist for the same systems: data points and error bars only; figure hashed with its calibration points; two independent digitisations, their difference added to the uncertainty; authors asked for tables in the next batch, and tier 3 replaced by a new version when they arrive; never in default views, never the sole evidence for a pattern, never scored in a frozen test unless the test says so in advance. Supersedes the earlier practice of not digitising.
- (d) **A baryon component may be absent** only where the source states it is negligible (quoted) or gives a measured upper limit.
- (e) **Every measurement carries an evidence tier** (data standard 2.0).

**Reason.** Excluding by format rather than by quality would leave cells empty that published numbers can fill; labelled tiers keep the strength of each measurement visible, and fixing the tier rules before the search keeps flexibility from following the data. Omitting a present component is excluded because it biases the comparison in one direction.

**Alternatives rejected.** Keep minimum N and machine-readable-only (thin coverage for format reasons); allow digitisation without tiers or replacement (blurs evidence strength); allow digitising only for case studies after an unanswered request (requests are on hold, so it would block cells indefinitely).

**Data seen at the time of ruling.** As D-034; no candidate dataset examined or plotted.

## D-036 — Globular clusters: profiles, apertures and the coverage rule; protocol clarifications

**Ruling (2026-10-29, JvH).** JvH: "1: (ii) + (iii) labelled + (i) otherwise, with the coverage threshold (I suggest 80%); 2: yes. 3: proceed as recommended." Not blind: ruled after Claude's analysis (D-031 item 4 is so far unmet; the stellar mass-to-light ruling is to be made blind).
1. **σ for the D-025 estimator**, in order:
   - **(ii) Registered conversion** where a source gives a line-of-sight dispersion profile: ⟨σ²_los⟩ = Σ wᵢ σᵢ², with weights wᵢ the light in each radial bin from the source's own surface-brightness profile or its cited structural model; errors propagated; only line-of-sight profiles. **Coverage rule:** the binned profile must span radii containing at least **80 %** of the system's light; the covered fraction is recorded and shown; below 80 % the system is recorded but not plotted. The code is written and tested on synthetic profiles, and the test is frozen, before any real profile is opened.
   - **(iii)** Where a source gives only a central or aperture dispersion: the source's own correction to a global value, or a cited published correction, never one derived by the Atlas; labelled `model_dependence = observable_form`.
   - **(i)** Otherwise the system is recorded, not plotted.
2. **ADS and VizieR** steps of the search (protocol §3) are run through the browser on JvH's computer; deviation #2 is remedied when their results are in the logs.
3. **Clarifications to the frozen protocol** (deviations register #3 to #9), all decided before any candidate data were opened:
   - stellar mass counted from stars is measured (D-034);
   - absent gas: system-specific upper limits where they exist, otherwise a cited, quoted statement for the kind, each system marked "absent (literature limit for this kind)";
   - original datasets are preferred over compilations that repeat them; the compilation fills only systems the originals lack, and both stay in the record;
   - no input on either side may be derived from the system's own kinematics or acceleration (e.g. a distance from the dispersions);
   - dwarf galaxy or star cluster: the source's label where sources agree; where they disagree or the label rests on dynamics, "ambiguous: dwarf galaxy or star cluster"; size, luminosity and metallicity spread are continuous properties, never the classifier;
   - proper-motion-only dispersions are recorded, not plotted, in v1.0;
   - Solar System: default bounds are those printed as accelerations with a stated confidence level, shown as published (a value with errors shown as an interval), with GM☉ and distances from cited sources; lunar laser ranging is recorded for a possible separate system.

**Reason.** Recording only would leave the control (globular clusters) with one to three Milky Way systems, an omission that reads as selection; the weighted average is a fixed reduction of published numbers with no free parameters, of the same kind as g = V²/r; aperture corrections are model-dependent but labelled under D-029, as for X-COP. The clarifications close circular routes and keep labels from carrying the result.

**Alternatives rejected.** Record only (i) as the rule; aperture corrections derived by the Atlas; metallicity spread as a classifier (it is used in the literature as a proxy for the depth of the potential).

**Data seen at the time of ruling.** The A0, A3 and A5 search logs (metadata, documentation and methods sections); no profile, dispersion table or result opened or plotted.

---

## D-037 — Published dispersions with a reproduction check; who belongs in the globular-cluster cell

**Ruling (2026-10-29, JvH).** JvH: "1. Merge PRs #37 and #38. 2. Show the published dispersions. Also run a frozen recomputation from the velocities as a reproduction check … It is never plotted in place of the published value. 3. Old globular clusters go in, wherever they are … Young massive clusters stay out of v1.0 … Ultra-compact dwarfs go in the unusual-configurations cell (A7), labelled 'ambiguous: dwarf galaxy or star cluster' … and stay out of both default cells." Not blind: ruled after Claude's options and recommendation, which JvH adopted. JvH's reason (item 3): "classifying by age and structure doesn't use the dynamics. Mixing in the ultra-compact dwarfs would let a disputed label shape the globular-cluster picture."
1. **Dispersions from individual velocities** (A3, A5, and any cell where a source releases per-star velocities and its own dispersion):
   - the **published dispersion** is the value shown, with the source's membership and binary treatment recorded;
   - the released velocities are kept in the record as observables;
   - the Atlas runs a **reproduction check**: a recomputation of the dispersion from the released velocities, with the source's own membership, by a method written and frozen by hash before any velocity file is opened, and a pass/fail tolerance frozen with it. The result (pass or fail, with the numbers) is published for every system, whichever way it goes;
   - the recomputed value is never plotted in place of, or beside, the published value in default views.
2. **Globular-cluster cell (A3):**
   - old globular clusters are included wherever they are (Milky Way, Magellanic Clouds, dwarf galaxies, M31, more distant hosts); the host galaxy is recorded as a property and is never used as a filter;
   - young massive clusters are outside v1.0 and kept as leads for a later cell;
   - ultra-compact dwarfs go in A7 (unusual configurations), labelled "ambiguous: dwarf galaxy or star cluster" (D-036 clarification on kinds), and stay out of the A3 and A5 default views.

**Reason.** Computing dispersions would put the Atlas's own membership, binary and outlier choices on top of the result, which matter most for the faintest systems; showing only published values and checking them is reproducible and keeps the sources' numbers as the result. Classifying clusters by age and structure does not use the dynamics.

**Alternatives rejected.** Published dispersions only, without a check; Atlas-derived dispersions shown as Atlas values; ultra-compact dwarfs in A3 or A5.

**Data seen at the time of ruling.** The A0, A3 and A5 search logs, including the ADS and VizieR (via ADS) addenda: titles and listing metadata, methods sections from the first run; no velocity file, dispersion table or result opened or plotted.

---

## D-038 — When a dispersion is plotted, which number counts, precedence, boundary objects

**Ruling (2026-10-29, JvH).** JvH ruled on the fourteen questions raised by the full-text screening of the A0, A3 and A5 candidates, adopting Claude's recommendations as worded in his message of 13:56 MDT (quoted in substance below). Not blind: ruled after Claude's options and recommendations (D-031 item 4 still unmet; the stellar mass-to-light ruling is to be made blind). JvH's reasons are those he quoted with each ruling.

**1. When a dispersion is plotted**
- **1A. Whole-sample dispersion.** Plotted only if the member stars reach beyond the half-light radius, as the source states it. Otherwise it is treated as an aperture value (needs the source's own or a cited correction, otherwise recorded only). The star-count weighting is registered as a named assumption ("member-sample σ taken as representative of the light-weighted σ"), shown on every point that uses it.
- **1B. Aperture values corrected only to a central value.** Recorded, not plotted, unless the source or a cited paper gives the whole-system value. Earlier extragalactic sets (M31, NGC 5128 and others screened E) are re-checked the same way.

**2. Which number counts**
- **2A.** Where a source gives both, the second moment (including rotation) is used; the dispersion about rotation is recorded. Reason (JvH): "The estimator measures how much motion holds the system up, and rotation is part of that."
- **2B.** Multi-population fits: the single whole-sample value is used; components are recorded. Reason: "Splitting into components adds a model choice on top of the data."
- **2C.** Later re-analyses adding a binary-star correction to someone else's data: recorded as alternatives, never the default. Reason: "They add no new measurements, and the original stays the record."
- **2D.** Fitted dispersion profiles: used under the profile rule (D-036 ii) only where no binned profile is tabulated; labelled as fitted forms (`model_dependence = observable_form`); the 80% light coverage is judged from where the data reach, never from where the fit extends.

**3. Several measurements of one system**
- **3A.** Original papers are the default. Geha et al. (2026, Keck/DEIMOS Stellar Archive) is a labelled alternative, and the default only for systems it alone covers. A consistency check between the originals and Geha is written and frozen before either set of values is opened; its result is published whichever way it goes. Reasons (JvH): D-036 already prefers originals; switching to whichever dataset turned out bigger, mid-search, is an after-the-fact change.
- **3B.** Among several originals for one system: first the paper that releases its per-star velocities; then the one with the most member stars; then the most recent. All are kept and shown.

**4. Boundary objects**
- **4A.** Objects whose classification the sources dispute (Crater/Laevens I, UMa3/U1, Tucana III, G1 and others like them) go to A7, labelled "ambiguous: dwarf galaxy or star cluster", consistent with D-037; they stay out of the A3 and A5 default views.
- **4B.** M54 is a globular cluster (A3). The Sagittarius nucleus's own stars count as part of the Sagittarius dwarf galaxy (A5). Membership rests on a metallicity cut, noted on both pages.
- **4C.** VV124 goes to A5 with its measured gas in the baryonic side; its "transition" label is shown as a property.
- **4D.** AIMSS compact stellar systems: the source's own label where it gives one; otherwise A7, labelled ambiguous. The Atlas never assigns a type from size or dynamics.

**5. Small calls**
- **5A.** A dispersion given only in a paper's running text is tier 2, flagged "text", transcribed twice.
- **5B.** Bounds on a single distant body (Planet Nine-type) are recorded in A0 as a separate "localised extra mass" sub-row, never a default: their implied pull is directional and tidal, not a uniform outward pull.
- **5C.** A bound from a single asteroid's orbit (Icarus) is recorded, never a default, consistent with R3.

**Addendum (2026-10-29 14:06 MDT, JvH: "apply the rule 2A by analogy").** Where a source gives a dispersion both with and without a fitted velocity gradient (first case: Antlia 2, Ji et al. 2021), the value without the gradient model is used and the gradient-removed value is recorded, by analogy with 2A. Not blind; data seen: search-log metadata and methods only.

**Alternatives rejected.** 1A: plot every whole-sample value; apply the 80% light test (sources rarely state member positions). 1B: Atlas conversion of central to global with a model. 3A: the re-reduction as default everywhere. 4A: placing disputed objects in A3 or A5.

**Data seen at the time of ruling.** The A0, A3 and A5 search logs including §6 (ADS titles and listing metadata) and §7 (full-text screening: abstracts, methods, data statements, table headings); no dispersion, velocity, mass, mass-to-light value or result opened or plotted.

---

## Note on D-028 — Protocol deposited on Zenodo

**2026-10-29, deposited by JvH.** The frozen selection protocol, taxonomy and freeze record are deposited on Zenodo as "Atlas of Extra Gravitation: v1.0 taxonomy and selection protocol (frozen 2026-10-29)", DOI [10.5281/zenodo.23780203](https://doi.org/10.5281/zenodo.23780203) (concept DOI 10.5281/zenodo.23780202), CC BY 4.0, open access. Claude checked the MD5 checksums Zenodo shows for all four files against the repository copies: all match, so the deposited protocol files are byte-identical to the frozen versions (SHA-256 in `data/taxonomy.json`). This meets TAXONOMY §6.8: the outside timestamp exists before the first new conversion.

---

## D-039 — Stellar mass-to-light ratio for star clusters and dwarf galaxies

**Ruling (2026-10-29 16:14 MDT, JvH).** Adopted Claude's recommendations on the four choices (protocol §5; issue #45). **Not blind:** JvH asked for the analysis and recommendations before ruling, so D-031 item 4 (at least one method ruling in three made blind) remains unmet; JvH confirmed (2026-10-29 16:18 MDT) that D-031 stays as written and that the lensing-projection ruling (protocol §5; issue #13) is the next blind ruling: Claude presents the options and evidence without a recommendation, and JvH rules before seeing one. JvH's reasons are those stated with each ruling, resting on the charter: assumptions shown with published ranges and effects computed from the data; observations first; continuous properties stay continuous; symmetry; the control shown as firmly as honest.

1. **Default value per system.** One model family: Bruzual & Charlot (2003) with the Chabrier (2003) IMF, as used by McLaughlin & van der Marel (2005) for clusters and Woo, Courteau & Dekel (2008) for dwarfs.
   - Milky Way and Magellanic globular clusters: the per-cluster values tabulated by McLaughlin & van der Marel (2005, Table 8); the Atlas computes nothing.
   - Other old systems: interpolation of the published model tables by metallicity (old age, unless the source gives another), with code frozen before use.
   - Dwarf galaxies with a cited star-formation-history value: that value, labelled.
   - Sources' own stellar-population values: recorded as alternatives, not the default.
   - A single fixed value for all systems was rejected: the ratio depends on metallicity and age, which correlate with kind and size, so a fixed value would build a trend along a continuous property into the comparison.
2. **IMF default:** Chabrier/Kroupa. Before the assumption is frozen, the direct evidence on the low-mass IMF in old clusters and dwarfs (for example counted mass functions) is read at source and recorded; if it contradicts this default, it returns to JvH.
3. **Range (slider):**
   - star clusters: from about 0.5× the model value (loss of low-mass stars through dissolution; Kruijssen & Mieske 2009, range 0.53–1.00) up to the Salpeter value (60–75% above Chabrier, McLaughlin & van der Marel 2005; about 1.5×, Maraston 2005); asymmetric, shown as such. The dissolution correction is a range bound only, never a per-cluster default (it would need masses that may be dynamical; D-036 #6);
   - dwarf galaxies: model, age and metallicity spread plus the IMF span, plus the published spread between star-formation-history and colour-based values (Woo et al. 2008); no dissolution term.
4. **Counted stellar mass** (star counts, D-036 #3): the ratio route is the default for every system; counted masses are shown as alternatives wherever the source shows they do not depend on the cluster's motions (verified per source before use). A cross-check (do counted masses fall inside the ratio's range?) is written and frozen before either is compared, and its result is published whichever way it goes.

**Alternatives rejected.** A fixed value for all; sources' own values as default; Salpeter default; a range without the IMF; counted mass as default (possible dependence on the motions, and mixing two routes by which clusters happen to be nearby).

**Data seen at the time of ruling.** The model sources' descriptions and stated ranges (McLaughlin & van der Marel 2005 §3; Maraston 2005; Kruijssen & Mieske 2009 Table 1 and Eq. 5, canonical model values only; Woo et al. 2008 §2.1 and Tables 1–2; Pace 2025 on its mass-to-light ratio). No dynamical mass or dynamical mass-to-light value was shown to JvH. Claude saw some dynamical values in passing in older abstracts during screening (search logs §8a); none was used or recorded.

**Item 2 confirmed (2026-10-29 16:19 MDT, JvH: "keep").** After the low-mass IMF evidence was read (`docs/sources/stellar-ml-2026-10-29.md`): the dwarf-galaxy evidence is consistent with the default; the cluster evidence for fewer low-mass stars rests partly on fits to the motions and its direction lies inside the ruled range. The Chabrier/Kroupa default stands; the evidence is recorded in the assumption's registry entry. Baumgardt et al. (2023) global masses depend on the motions and are not used as the counted-mass alternative.

**To read before freezing:** the Bruzual & Charlot (2003) model tables; the direct low-mass IMF evidence; the Baumgardt et al. star-count method (independence from the motions).

---

## D-040 — Who proposed each ruling, instead of blind rulings (amends D-031 item 4)

**Ruling (2026-10-29 16:29 MDT, JvH; on Claude's recommendation).** JvH: "go for b." Replaces D-031 item 4 ("for at least one in three method decisions, JvH rules before seeing Claude's recommendation").
1. **Dropped:** the requirement that some method rulings be made before JvH sees Claude's recommendation. D-039's designation of the lensing-projection ruling as blind is withdrawn.
2. **Recorded for every decision from D-040 on,** in addition to D-031 item 1 (options, data seen at ruling, delegation, JvH's reason): **who proposed** the ruling (JvH, Claude or another named party) and, where the proposal was not JvH's own, **whether JvH adopted it unchanged, amended it or overruled it**, with what he changed. Earlier entries already show this in their ruling line and are not rewritten.
3. The project description's line "Claude proposes, builds and checks; JvH rules, sometimes before seeing Claude's recommendation" becomes "JvH and Claude both propose; Claude builds and checks; JvH rules, and the record shows who proposed what and what was changed." (Wording corrected by JvH, 16:33 MDT: "JvH can propose too.")
4. The frozen selection protocol (§5) still mentions D-031 item 4; it is not edited, and the change is recorded in the deviations register (#17).

**Reason (JvH's question, Claude's analysis).** Asking a collaborator for an opinion before deciding is normal practice; blind rulings are not a standard requirement of science and were added here as an extra safeguard against the perception that the methods were chosen by the AI. Their cost is that JvH would rule on technical questions without the analysis he wants, which can make rulings worse rather than more independent. The checkable protections are already in place: pre-registration with outside timestamps, the decision record (data seen, delegation, reasons, and now who proposed and what changed), disclosure of AI assistance, the outside review before v1.0, and results published whichever way they go.

**Alternatives rejected.** Keep D-031 item 4 (a); one symbolic blind ruling, then drop it (c); a sealed-recommendation procedure (judged overkill by JvH).

**Data seen at the time of ruling.** None relevant (a process decision).

**Proposed by** Claude; **adopted unchanged.**

---

## D-041 — Data standard 2.0.0 frozen

**Ruling (2026-10-29 17:08 MDT, JvH).** "approve 2.0.0, merge 54." **Proposed by** Claude (PR #54); **adopted unchanged.**
- `docs/data-standard.md` version 2.0.0 is frozen (`data/frozen/data-standard-2.0.0.json`). The validator that implements it is not frozen, so bugs can be fixed through tested pull requests; it must keep implementing the frozen text. Version 1.3.0 is kept unchanged in `docs/data-standard-1.3.0.md`; the three 1.x packages stay valid under it and are re-issued under 2.0 after v1.0 (D-029).
- Content: D-029's specification (observables first, selection, baryon inventory, precedence) with the rulings since: D-033 (distance or redshift required), D-034 (statuses), D-035 (evidence tiers), D-036 (light weighting, coverage, aperture corrections, no kinematic inputs, kinds), D-037 (published values; reproduction check; host), D-038 (plotting rules, which number counts, defaults and alternatives, boundary objects in A7), D-039 (stellar mass-to-light registry fields).

**Reason.** Every v1.0 package must be built to one fixed format, written before any of them is converted.

**Alternatives rejected.** Building the first packages before freezing the standard (the format would follow the data).

**Data seen at the time of ruling.** The standard text and validator tests (synthetic); no new data.

---

## D-042 — Globular clusters: the Baumgardt database, precedence after the plotting rules, distances

**Ruling (2026-10-29 18:52–18:53 MDT, JvH).** **Proposed by** Claude; **adopted unchanged** on all three questions.
1. **The Baumgardt Galactic Globular Cluster Database** (v4, 2023; Baumgardt & Hilker 2018 and later) pools stellar velocities from many teams with its own, applies its own membership and binary rules, and computes profiles. It is treated as a **re-analysis**, like Geha et al. 2026 (D-038 3A): an alternative to the original papers, and the default only for clusters it alone covers.
2. **Plotting rules first, then precedence.** For each system, the plotting rules (D-036 ii coverage ≥ 80%, D-036 iii, D-038 1A and 1B, D-035 tiers, D-036 #6) are applied to every candidate value first; the default is then chosen by precedence (D-038 3A, 3B; item 1 above) among the values that pass. A value that fails a plotting rule is recorded, never the default, and never hides a value that passes. Applies to every kind.
3. **Distances for Milky Way globular clusters:** Harris (1996, 2010 edition) horizontal-branch distances are the default. Distances derived from a cluster's own motions are never used (D-036 #6). Baumgardt & Vasiliev (2021) distances are shown as a cross-check only, and only with any motion-based method removed if their table lists methods separately.

**Reason.** Treating every pooled re-analysis the same way keeps one rule; choosing the default only among values that pass the plotting rules prevents a valid measurement from being hidden because a higher-ranked one covers too little of the system, which would read as selection; horizontal-branch distances come from starlight only. Ruled before any profile, coverage value or distance table was opened. Claude stated in advance that, with items 1 and 2 together, the Baumgardt profiles will probably supply most plotted Milky Way clusters.

**Alternatives rejected.** Item 1: Baumgardt as an original (it would be the default almost everywhere by D-038 3B) or as a compilation under D-036 #5. Item 2: precedence first, then plotting rules. Item 3: Baumgardt & Vasiliev (2021) averages as default (they include motion-based distances).

**Data seen at the time of ruling.** The A3 search log (metadata and methods), the Baumgardt database index page (list of files and terms only); no profile, coverage value or distance opened.

---

## D-043 — One point per system on the map

**Ruling (2026-10-29 20:55 MDT, JvH).** "Yes I like your recommendations for the build." **Proposed by** Claude; **adopted unchanged**, with the light-radius multiple (2 × the source's half-light radius) proposed by Claude in the build and confirmed by JvH before merge (21:02 MDT: "Do twice the half light").
1. The map gains a reader's choice of points: **every measurement** (the default view, unchanged under D-012 and D-027), **one per system at the outermost measured radius**, or **one per system at a radius set by the light** (the first measured radius at or beyond 2 × the source's effective radius).
2. Each point is an existing packaged measurement chosen by the rule; nothing is interpolated, extrapolated or recomputed. Values are labelled as within a radius, never as totals.
3. Systems whose data do not reach the light-defined radius, or whose source gives no half-light radius (the X-COP clusters, whose usual size R500 is defined from total mass and is not used), are left out and counted on the page.
4. Stacked lensing bins are averages over many galaxies, not systems, and are unchanged.
5. A systematics colour, "outermost measured radius", lets readers check whether survey depth shapes the one-per-system picture (D-033).

**Reason.** The full map has many points per system and is hard to read; a one-per-system view is simpler, but a total mass cannot be measured, so the honest form picks a measured point by a declared rule. Outermost radius uses everything measured; the light-defined radius makes systems comparable and is independent of survey depth; showing both, with the depth check, keeps either from carrying the result.

**Alternatives rejected.** Extrapolated total masses; R500 for clusters (defined from the observed side); replacing the default view.

**Data seen at the time of ruling.** The published map of the three v1 packages.

---

## Recorded alongside (not decisions; corrections to the plans)

- X-ray hydrostatic measurements are not "motions": the method field distinguishes kinematic from hydrostatic, and plain-language labels for X-ray points must say gas pressure balance, not motions.
- Lensing g_obs always involves a deprojection; it is recorded as a named assumption for each lensing package.
- Solar System anchors on the map need their own data package with full provenance, or they are omitted from v0.1.
- The mockup's illustrative points are generated from a published fitting function for the radial acceleration relation; that code is not reused, and mockup screenshots are not circulated.
- Schedule: the four-week estimate is replaced by milestones (decisions; repository; data packages passing reproduction tests; site; reviews; release). Estimated 8–12 weeks with one maintainer.
- JvH to register an ORCID before the first Zenodo release.

---

## D-044 — Map windows set by the data; per-point error bars by default

**Ruling (2026-10-30, JvH).** "Yes, please fix the issues" (audit issue #61). **Proposed by** Claude; **adopted unchanged**.
1. **No hidden points.** Each lens's default window is widened from its fixed frame to the full extent of the packaged data (padding 0.15 dex, rounded to 0.5 dex). If a point still falls outside the window (zoomed or not), it is never silently dropped: unzoomed, it is drawn as a small diamond on the frame edge; zoomed, the page states how many measurements lie outside the window. Lenses with equal axes keep equal spans when zoomed.
2. **Error bars say what they are.** Only g_obs error bars are drawn, and the control says so ("Error bars on g_obs"). The default is **per point**: for SPARC rotation curves, the velocity uncertainty only (2 e_V / V), because distance and inclination errors move a whole galaxy together and are not independent per point. A **Full** switch shows the packaged total (velocity, distance, inclination). Other datasets show their packaged errors in both settings.
3. Error bars whose lower end reaches zero or below are drawn open-ended (an arrowhead) and counted on the page, never clipped silently.

**Reason.** The audit found 26 measurements (17 SPARC points with ratio 0.07–0.30; 9 KiDS bins with ratio 103–307) outside the fixed windows and therefore invisible, which lets the frame carry the result; and full per-point error bars double-count distance and inclination, which are correlated within a galaxy. Showing everything, and labelling what the bars include, follows the standards that labels never carry the result and that uncertainties are shown openly.

**Data seen at the time of ruling.** The packaged SPARC, KiDS-1000 and X-COP v1 tables as plotted on the map (already public); the audit counts above. No new data.

---

## D-045 — Globular clusters: bins, light model, radius, luminosity and the reproduction check for the Baumgardt profiles

**Ruling (2026-10-30 10:03 MDT, JvH).** "do 1-5 as recommended." **Proposed by** Claude; **adopted unchanged**.
1. **Bins.** Proper-motion bins are recorded, not plotted (D-036 #8). Each line-of-sight dataset within a Baumgardt profile is a separate candidate value, converted on its own (bin edges inferred from the mean radii, flagged `edges_inferred`). The plotting rules are applied first, then precedence (D-042). Datasets are never merged.
2. **Light model.** The D-036 (ii) conversion gains King (1966) as version 2 (`aeg.king66`), written, tested and frozen before use. Parameters come from McLaughlin & van der Marel (2005), King fit; otherwise from Harris (2010) c and r_c, read as log₁₀(r_t/r₀) and r₀. That reading is a registered assumption, decided by a pre-registered test in the package's REPRODUCTION.md.
3. **Half-light radius.** McLaughlin & van der Marel's projected half-light radius from the same King fit, rescaled to the Harris distance; otherwise Harris r_h. r½ = 4/3 R_h (D-025). Harris r_h is shown as a cross-check.
4. **Luminosity.** Harris integrated V with the Harris distance (consistent with D-042); McLaughlin & van der Marel's model luminosity as a cross-check.
5. **Reproduction check (D-037) without published bin edges.** Bins are rebuilt as consecutive groups of the published star counts, in order of radius. Members have RV membership probability > 0.5; stars with single-star probability < 0.5 are excluded. The rule is frozen (`aeg.repro_bins`) and every result is labelled "reconstructed binning".

**Reason.** These were Claude's reasons, adopted by JvH.
- Datasets in one profile can overlap, and merging them would be an Atlas analysis choice.
- King (1966) is the model both structural sources fit. Without it, the conversion would substitute a model family neither source used.
- Taking the radius and the light model from the same fit keeps the weights and r½ consistent.
- Harris distances and magnitudes keep one distance scale (D-042).
- Rebuilding bins by a frozen rule tests something real. Marking every system "not testable" would be honest, but it would test nothing; the label says where a fail may come from.

**Alternatives rejected.**
- Merged or first-listed datasets (1).
- King 1962 with Harris parameters, or Plummer with the Baumgardt radius, which rests on fits that use the motions (2).
- Harris r_h as default (3).
- McLaughlin & van der Marel luminosity as default (4).
- All systems not testable (5).

**Data seen at the time of ruling.**
- Column definitions and documentation of the Baumgardt pages, RV files, Harris (2010) and McLaughlin & van der Marel (2005).
- The values disclosed in deviation #19: part of one RV-file row (no velocity), six rows of McLaughlin & van der Marel Table 13, and ten rows of Harris Part II.
- No dispersion profile or structural value.

---

## D-046 — Globular-cluster package proceeds after reproduction test 2 failed (after-result decision)

**Ruling (2026-10-30 10:25 MDT, JvH).** "Go for B." **Proposed by** Claude (option B of three); **adopted unchanged**. **This decision was made after a frozen test result was known** (D-031 item 2). It therefore goes to the outside reader at the v1.0 review (D-032). If the reader does not confirm it in writing, `aeg-d-gc-baumgardt` stays out of v1.0.
1. Reproduction test 2 of `aeg-d-gc-baumgardt/v1` stays recorded as **FAIL** (152 of 153 King fits reproduced; `REPRODUCTION_RESULT.md`). It is shown on the dataset page and never re-scored.
2. Despite REPRODUCTION.md's clause that a failed test stops the package, the conversion and tests 1, 3 and 4 and the D-037 check run as frozen. Each is published whichever way it goes, and any further fail stops the package.
3. MW-PAL1 is recorded, not plotted. The reason given is: "source structural parameters internally inconsistent (scale radius in pc vs angular radius × distance; reproduction test 2)". Its parameters are not repaired, and Harris is not substituted.

**Reason.** These were Claude's reasons, adopted by JvH.
- The test did its job: it confirmed the King (1966) code on 152 fits to a median of 0.0006 dex. It found a defect in one row of the source table, which is documented.
- The cause is independent of any acceleration: none had been computed.
- Pal 1 could not be plotted in any case, since its profile has one bin.
- Holding the whole control cell until the outside review would delay a v1.0 gate item by months and change no plotted value.

**Alternatives rejected.**
- (A) Hold the package until the outside review. This was the strictest option, and was rejected for its cost.
- (C) Re-run test 2 with the angular radius. This would be re-scoring after the result, which is forbidden.

**Data seen at the time of ruling.**
- The structural tables of McLaughlin & van der Marel (2005), as test 2 read them, and test 2's per-row results.
- The Baumgardt profile rows for Pal 1 (one bin).
- The values disclosed in deviation #19.
- No converted dispersion, g_obs or g_bar.

**For the outside reader (v1.0 review):** confirm or reverse D-046.

---

## D-047 — Harris-only globular clusters stay recorded only

**Ruling (2026-10-30 10:48 MDT, JvH).** "Ruling: keep recorded only." **Proposed by** Claude (option A of two); **adopted unchanged**. Ruled after reproduction test 4's result and before any g_obs or g_bar of the package was looked at.

The 36 clusters whose structural model would come only from Harris (2010) are recorded, not plotted, in `aeg-d-gc-baumgardt/v1`, as test 4 pre-registered. They may return in a later version under a reading frozen before use, or through packages of the original papers.

**Reason.** This was Claude's reason, adopted by JvH. Test 4 showed that Harris r_c is the half-power radius, while Harris c behaves as log(r_t/r₀) (median difference 0.000 against McLaughlin & van der Marel) despite the catalogue key defining c = log(r_t/r_c). Any new reading would be built after the result, on an internally ambiguous source.

**Alternative rejected.** (B) Read r_c as the half-power radius and c as log(r_t/r₀) now. That would be a rule changed after a test result (D-031 item 2) and would rest on a guess about which definition is the misprint.

**Data seen at the time of ruling.**
- Test 4's per-cluster comparison (`checks/test4_harris_rc.csv`).
- The conversion counts.
- The D-037 check results.
- No g_obs or g_bar.

---

## D-048 — Dwarf galaxies (A5): LVDB as an index, the half-light radius, and kinds whose label rests on dynamics

**Ruling (2026-10-30 12:23 MDT, JvH).** "As recommended." **Proposed by** Claude; **adopted unchanged**. Ruled before any LVDB value was opened: column headers and documentation only.
1. **The Local Volume Database (Pace 2025; v1.1.1, CC0) is an index; the originals are the record.** Each default value is the original paper's published value, located through LVDB's reference column. An independent agent reads every value at source in the original and records:
   - the value with its quote and location;
   - whether the members reach beyond the half-light radius as the source states it (D-038 1A);
   - the binary treatment.

   Disagreements with LVDB are logged. This applies D-036 #5 (originals before compilations) and D-031 item 3.
2. **Half-light radius:** the azimuthally averaged (circularised) projected half-light radius, consistent with the spherical estimator of D-025. The semi-major value is recorded as a cross-check.
3. **Kinds:** D-036 #7 is applied as written.
   - A system whose galaxy label rests only on its velocity dispersion or its metallicity spread goes to A7, labelled "ambiguous: dwarf galaxy or star cluster".
   - The basis of each label is read in its reference by a rule frozen before any dispersion is opened.
   - A7 gets its own view on the map, so these systems are shown, labelled, and kept out of the A3 and A5 default views.

   **Amends D-028 item 5:** the gate item "the lowest-g_bar individual systems (dwarf spheroidals and ultra-faint dwarfs)" is met when those systems are live in A5, or in the A7 view where their kind is disputed.

**Reason.** These were Claude's reasons, adopted by JvH.
- LVDB carries the originals' numbers, but only the originals state member coverage (1A) and binary treatment.
- The estimator assumes sphericity.
- "Confirmed galaxy based on spectroscopy" often means the dispersion or metallicity spread, which D-036 forbids as a classifier. An A7 view keeps the faintest systems visible without letting dynamics decide their kind.

**Alternatives rejected.**
- (1) LVDB values used directly as a compilation: this skips 1A.
- (2) The semi-major radius as default.
- (3) LVDB's "confirmed galaxy" label accepted for A5: dynamics would decide the kind.

**Data seen at the time of ruling.** LVDB column headers, row counts and documentation (definitions of `confirmed_real` and `confirmed_galaxy`). The A5 search log. No dispersion, structural or luminosity value.

---

## D-049 — Kind-basis rule, version 2 (after-result decision)

**Ruling (2026-10-30 13:35 MDT, JvH).** "Fix D 049 as proposed." **Proposed by** Claude; **adopted unchanged**. **Made after the version 1 coding result was seen, and before any velocity dispersion, structural value or luminosity of an A5 candidate was opened.** It goes to the outside reader at the v1.0 review (D-031 item 2).

`docs/methods/D049_KIND_BASIS_V2.md` replaces version 1. Version 1 stays frozen, and its literal result stays on record (`aeg-d-dwarfs/v1/reading/kinds_v1.csv`).
1. **X narrowed:** only "calls it a star cluster" or "concludes the kind is undetermined". A hedged or provisional galaxy label is coded by its stated grounds.
2. **Supersession:** an X counts unless a later paper in the evidence set gives the kind on light, population or gas grounds. A later settlement by dynamics or metallicity spread leaves the X standing.
3. **Evidence:** pre-arXiv papers are read as ADS scans through JvH's browser. Systems with no discovery reference add their structural reference.
4. **Re-coding:** the sheets are re-coded and the 20% double coding is re-compared. Both agreement rates are published.

**Reason.** These were Claude's reasons, adopted by JvH. Applied literally, version 1 put the classical dwarf spheroidals and the Magellanic Clouds in A7 for two reasons unconnected with their evidence:
- their discovery papers are not on arXiv, and the LMC and SMC have none;
- one 1938 paper's uncertainty counted even though it was settled later.

The coders also disagreed on whether "provisional" means X: 2 of 21 double-coded systems differed for that reason. Version 2 keeps the intended effect: systems whose galaxy label was settled only by dynamics stay in A7.

**Alternative rejected.** Apply the version 1 result as written.

**Data seen at the time of ruling.** The version 1 coding sheets and their result (kinds and reasons); the coders' reports. No dispersion, mass, structural value, luminosity or acceleration of any A5 candidate.

**D-049a (2026-10-30 13:47 MDT, JvH: "D-049a as recommended").** **Proposed by** Claude after JvH asked for a review "as a good scientist"; **adopted unchanged**.
- For systems version 2 places in A7, the evidence set adds the **earliest paper that calls the system a galaxy**, coded by its grounds. This replaces Claude's first proposal, which searched for the earliest paper arguing on light grounds. That proposal was withdrawn as a search for favourable evidence: unequal in effort and not reproducible.
- arXiv-era papers are read by an independent agent and pre-arXiv papers as ADS scans by the main session (disclosed), with a second reader checking a sample of scan readings.
- **The rule is then frozen with no version 3.** Whatever it produces is published with its reasons. Both D-049 and D-049a go to the outside reader.

**Reason (Claude, adopted).**
- The rule's purpose (D-036 #7) is to prevent circular selection by dynamics. The deciding fact is therefore historical: was the system named a galaxy before or without its dynamics?
- Three revisions after seeing outputs risk tuning the list toward expectations. A fixed, reproducible target and a commitment to stop are the safeguards.
- An A7 system is still shown, in its own view.

**Data seen.** The version 1 and version 2 coding results; no dispersion, structural value, luminosity or acceleration.

---

## D-050 — Which copy of a paper is "the original"

**Ruling (2026-10-30 15:28 MDT, JvH).** "Let's go with B." **Proposed by** Claude (option B, recommended); **adopted unchanged**. Made before any value of an A5 candidate was opened. Applies to the second reading of every package converted after this date; the second readings already published are not reopened.

1. **The version of record is read wherever it can be read.** Otherwise the latest arXiv version is read.
2. **Each packaged value records the copy it was read from:** version of record, or arXiv identifier and version.
3. **Where both are readable,** the second reader checks the arXiv value against the version of record. On any difference the version of record wins, and the difference is logged.
4. **Errata:** an erratum is searched for every paper used. An erratum overrides the printed value, and the override is logged.
5. **Papers whose arXiv record shows no sign of acceptance** (no journal-ref and no "accepted" or "published" in the comments) must be read in the version of record.

**Reason (Claude, adopted).**
- D-048 makes the original papers the record but did not say which copy. arXiv versions can differ from the published text, and errata can correct printed numbers.
- The version of record is what is cited, so it should decide.
- Allowing the arXiv version where the version of record cannot be read, labelled per value, keeps the work possible without hiding where a number came from.
- In `aeg-d-dwarfs/v1`, 24 of the 109 arXiv versions show no sign of acceptance, 12 of them dispersion papers. Item 5 covers them.

**Alternatives rejected.**
- (A) Version of record only: some older papers may not be readable by JvH.
- (C) arXiv only: this fails D-048 wherever the versions differ.

**Data seen at the time of ruling.**
- LVDB reference columns and bibliography.
- arXiv abstract pages (versions, journal-ref, comments).
- No value of any A5 candidate.

---

## D-051 — Member coverage from the source's own table (after-result decision)

**Ruling (2026-10-30 16:59 MDT, JvH).** "Proceed with B and its refinements." **Proposed by** Claude after JvH asked "what would a good scientist do?". **Adopted unchanged.**

**Made after seeing results.** Under D-038 1A, with evidence from the papers' prose only, 16 of 103 A5/A7 systems had a plotted default. Claude had seen that count, and dispersion values had appeared in the readers' reports. No value entered the choice. **Goes to the outside reader** at the v1.0 review (D-031 item 2), with D-046, D-049 and D-049a.

Specification: `docs/methods/D051_COVERAGE.md`, frozen with `pipeline/aeg/coverage.py`, `reproduction/coverage_from_tables.py` and `reproduction/apply_sigma_rules_v2.py`.

1. **D-038 1A is unchanged.** Member stars used for the dispersion must reach beyond the half-light radius.
2. **Evidence admitted:** the source's prose (in half-light-radius units), or the source's own per-star member table.
   - Members are those the source states it used for the value.
   - Each member's elliptical radius is computed against the **same R_h the plotted point uses**: the structural original's centre, ellipticity, position angle and semi-major half-light radius.
   - The value passes if at least one member lies beyond the half-light ellipse: 1A's literal threshold.
3. **Published for every system checked:** members, members beyond R_h, the fraction, and the largest r/R_h. These are not a second threshold.
4. **Safeguards.**
   - Specification and code are frozen before any table is opened.
   - Unreachable tables leave the value as "coverage not checkable", never guessed.
   - The prose-only result stays on record and is published beside this one.
5. **Duplicate printings** of a paper's adopted estimate: the table printing, otherwise the most significant digits. A tie, or genuinely different estimates with no stated preference, go to JvH.
6. **Lower limits:** recorded, never plotted.

**Reason (Claude, adopted).**
- 1A exists because g_obs = 3σ²/r½ needs a dispersion that represents the whole system.
- Testing only the prose measures how papers are written, not where their members are. A paper whose released table reaches several R_h failed while a vaguely worded one passed.
- The alternative rejected in D-038 (an 80%-of-light test) was set aside because sources "rarely state member positions". That reason does not apply where the source releases its table.
- Option B keeps the rule's wording and threshold, and admits only the source's own data. It is reproducible and adds no model.
- Judging coverage against the plotted point's own R_h keeps the test consistent with the estimator.

**Alternatives rejected.**
- (A) Prose only: tests writing style, not coverage.
- (C) Read "within N r_h" (N > 1) as "beyond": an outer bound is not evidence that members reach there.
- (D) Relax 1A: this changes a ruled standard after seeing the count.
- A stricter threshold than one member (e.g. a minimum fraction): inventing it after seeing counts would itself be after-result tuning.

**Data seen at the time of ruling.**
- The two codings, the adjudication and the counts from the version 1 rule script: plotted 16, aperture 75, flagged 16, lower limits 3.
- The readers' and coders' reports, which mention some dispersion values.
- No per-star table and no structural value.

---

## D-052 — A5 structure, distance and magnitude: which printed value is used

**Ruling (2026-10-30 18:09 MDT, JvH).** "Rule as recommended." **Proposed by** Claude. **Adopted unchanged.** Made before any structural, distance or magnitude value was looked at by the main session or used. The two independent readings and their adjudication were complete; the values were seen by the readers and adjudicators only.

Specification: `docs/methods/D052_STRUCTURE_SELECTION.md`, frozen with `reproduction/select_structure.py`.

1. **Profile fit.**
   - Use the fit the paper adopts.
   - If it adopts none, take the first printed fit in this fixed order: exponential, Plummer, Sérsic, King.
   - All other fits are recorded and shown.
2. **Half-light radius convention.**
   - Where the paper does not say whether r_h is semi-major or circularised, and it fits ellipticity in the same model, the value is treated as semi-major.
   - This is a named assumption, "r_h convention not stated". Its effect (the circularised reading) is computed from the data and shown on each affected point.
3. **Distance.**
   - Use the paper's adopted value, otherwise the value stated in its abstract.
   - Anything still undecided goes to JvH.
   - D-036 #6 applies: no distance derived from the system's own motions.
4. **Magnitude.**
   - Rebuild the apparent magnitude as m_V,0 = M_V + (m−M)_paper wherever the magnitude paper prints both, then apply the Atlas distance.
   - Otherwise use the paper's M_V, flagged "distance basis of M_V differs".
5. **Duplicate printings** (as D-051): use the table printing, otherwise the one with the most significant digits.

**Reason (Claude, adopted).**
- A fixed order chosen before any value is seen keeps the choice of fit from tracking the result. Exponential comes first because it is the most widely used fit in this literature, which keeps systems comparable.
- Semi-major is the field's standard definition when ellipticity is fitted in the same model. Showing the other reading as a computed effect keeps the assumption visible, not hidden.
- REPRODUCTION.md takes the apparent magnitude as the observable. Rebuilding it from the paper's own modulus keeps L_V consistent with the Atlas distance.

**Alternatives rejected.**
- Averaging the profile fits: this mixes models.
- Treating unstated r_h as circularised: this is against the field's convention.
- Using M_V as printed throughout: this mixes distance bases.

**Data seen at the time of ruling.**
- Main session: the counts and kinds of disagreement between readings, and the quantity names and units present. No structural, distance or magnitude value of an A5 or A7 candidate.
- The readers' and adjudicators' reports mention a few values in passing. None entered the choice.

---

## D-053 — Resolving a compilation entry that lists several originals

**Ruling (2026-10-30 19:36 MDT, JvH).** "I choose A." **Proposed by** Claude as option A, recommended. **Adopted unchanged.** Made before any value in the originals behind McConnachie 2012 was read.

Specification: `docs/methods/D053_COMPILATION_ORIGINALS.md`, frozen with `reproduction/resolve_compilation.py`.

1. **Candidates.** Every original that the compilation lists for the value is a candidate, and each is read by two independent readers.
2. **One printer.** If only one candidate prints the quantity, it is used.
3. **Several printers.** The candidate whose printed value the compilation reproduces is used. This is a mechanical match at the compilation's printed precision, recorded with its location.
4. **No match** (the compilation averaged or converted): the most recent candidate that prints the quantity is used, flagged.
5. **Centres.** These come from the structure original if it prints one, otherwise from the discovery paper, which is the only reference in the compilation's centre table.
6. **Pre-arXiv originals** are read through JvH's browser (D-050).

**Reason (Claude, adopted).**
- D-048 makes the originals the record.
- The value match only identifies which paper a compiled value came from. It never chooses a value for its effect on the result.
- The fallback is fixed in advance.

**Alternatives rejected.**
- (B) Most recent original always: this may silently substitute a different measurement.
- (C) Leave these values undetermined: this loses data that has real originals.

**Data seen at the time of ruling.**
- McConnachie 2012's reference columns, notes and reference list, and the originals' titles and arXiv records.
- No value from the originals.
- Readers had read McConnachie 2012's own values in the earlier readings (structure, magnitude and dispersion sheets). The main session has not.

---

## D-054 — Centre used for the coverage check

**Ruling (2026-10-31 08:33 MDT, JvH).** "Proceed with 'B': The centre the structural paper used, measured or adopted." **Proposed by** Claude (option B, recommended, after JvH asked for a review "as a great scientist"). **Adopted.**

JvH's reason, in his words: "This is the only choice that keeps centre, ellipticity, angle and radius as one consistent set. The 'quoted, not measured' filter exists to keep the Atlas from taking a result second-hand. A centre used as the origin of a fit is part of that paper's own model, not someone else's result. The value is already double-read, and the source it was adopted from is recorded."

1. **Which centre.** The D-051 coverage check uses the centre the structural original used for its fit, whether that paper measured it or adopted it from another paper. Which of the two it was, and the cited source, is recorded.
2. **No centre.** A structural original that neither prints nor cites a centre leaves the value "coverage not checkable". There is no fallback.
3. **Cross-check (information only, not a gate).** Where the kinematics paper states its own centre, the outcome with that centre is also reported.

**Alternatives rejected.**
- (A) The measured centre only. This dropped 20 systems for a bookkeeping reason.
- (C) The kinematics paper's centre as the default. It pairs a centre with an ellipse fitted about a different one.
- (D) The LVDB centre. The database is an index (D-048).
- (E) Requiring a pass under every candidate centre. Usually there is only one consistent candidate.

**Data seen at the time of ruling.**
- The count and source papers of the 22 systems lacking a measured centre, and that 20 of them print an adopted centre.
- The coverage outcomes of batches 1 and 2 (PR #80).
- No dispersion value entered the proposal.

---

## D-055 — Nine A5 cases the frozen rules could not settle

**Ruling (2026-10-31 09:32 MDT, JvH).** "Proceed as recommended." **Proposed by** Claude. **Adopted unchanged.** Some coverage outcomes and the counts were known when these were proposed. Each recommendation follows a principle stated in advance, and none was chosen for its effect on any value.

Implemented in:
- `reading/d055_choices.csv` and `reproduction/apply_sigma_rules_v3.py` (items 2–5);
- `reading/sigma_candidates.csv` (item 1).

Items 6–9 are applied in the conversion.

1. **Hendricks 2014 (Fornax)** reports new VLT/FLAMES spectra, so it is an **original**. The candidate list had marked it "unclear".
2. **A paper prints its adopted value differently in two places.** Use the printing that matches the abstract or text:
   - And XXVI, Collins 2013: Table 4, not Table A1;
   - Cen I, Heiger 2024: Table 1, not Table 5.
3. **Unresolved dispersion given as a best value plus several upper limits.** Plot the upper limit the paper states in its abstract (REPRODUCTION.md: "plotted as limits at the level the source states"):
   - Grus II, Simon 2020: 90%;
   - Tucana III, Simon 2017: **95.5%**.

   Claude's proposal said "90% in both". That was wrong for Tucana III, whose abstract states the 95.5% limit. The rule as worded governs.
4. **SMC, Harris 2006.** The table value and the rounded summary are printings of one fit, so the table value is used.
5. **And II, Côté 1999.** The maximum-likelihood estimate is used. The biweight estimate is recorded as an alternative. The central σ₀ of the King-Michie fit is excluded, because it describes the centre only.
6. **NGC 6822.** A V flux density in Jy is not converted. The magnitude comes from RC3, the other listed original, once it is read.
7. **Leo T.** Where only g and r are printed, the published g,r→V transformation that McConnachie 2012 cites is used. It is registered as a named assumption, with its published scatter added to the error. It applies only where no V exists.
8. **Distance with no adopted value** (Segue 2, Boettcher 2013). Use the estimate based on the most stars: the blue horizontal-branch value rather than the single RR Lyrae star. This is a general tie-break after D-052 item 3.
9. **Coverage when the centre differs by fit** (Horologium I, Phoenix II). Run the test with each fit's centre, and pass only if both pass. This is as D-051 applies to ambiguous member windows.

**Data seen at the time of ruling.**
- The coverage counts and pass/fail outcomes of batches 1–3.
- The variant labels and locations of the values in items 2–5.
- In preparing item 3, the main session saw the printed Simon 2017 and Simon 2020 dispersion values and limits.

---

## D-056 — Converting RC3 catalogue values

**Ruling (2026-10-31 10:03 MDT, JvH).** "Rule as A for D-056." **Proposed by** Claude (A recommended, with items 2–3). **Adopted.** Made after reading RC3's column descriptions, and before any galaxy's RC3 value was used.

Implemented in `reproduction/rc3_convert.py` (frozen). It reads the identified rows (`reading/rc3_values.csv`, two readers) by record number from the VizieR VII/155 export.

1. **Magnitude:** V₀ = B₀ᵀ − (B−V)₀ᵀ, from RC3's own corrected columns. RC3's correction includes Galactic and internal extinction and a redshift term; the internal-extinction part is registered as a named assumption ("RC3 corrected magnitudes include internal extinction").
2. **Radius:** r_h = ½ × 0.1′ × 10^Aₑ (Aₑ = log effective-aperture diameter in 0.1′), treated as circularised.
3. **Shape:** ε = 1 − 10^(−R25), with RC3's position angle. The 25 mag arcsec⁻² isophote's shape stands in for the half-light ellipse; this substitution is recorded.

**Reason (Claude, adopted).**
- Only printed numbers are used, with no extinction model of the Atlas's own, as when a paper prints its own m_V,0.
- The radius and shape steps are unit arithmetic.

**Alternatives rejected.**
- (B) Raw values with a Galactic correction by an assumed A_V/A_B ratio.
- (C) Leave RC3 unused: nine systems would then have no luminosity.

**Data seen.** RC3 column descriptions only.

---

## D-057 — Metallicity used for the stellar mass-to-light interpolation (A5)

**Ruling (2026-10-31 10:18 MDT, JvH).** He ruled in these words: "the mean spectroscopic [Fe/H] from the original paper the database cites for it (ref_metallicity_spectroscopic), read twice like everything else. Where no spectroscopic value exists, use the database's photometric or isochrone original, flagged as such. This keeps D-048's 'originals are the record', and spectroscopic iron abundances are the standard input for these models." **Proposed by** Claude (option A, recommended). **Adopted unchanged.** Made before any metallicity value of an A5/A7 candidate was read.

1. **Spectroscopic first.** For REPRODUCTION.md's Υ_V route (b), each system's [Fe/H] is the mean spectroscopic value printed by the LVDB `ref_metallicity_spectroscopic` original. It is read by two independent readers.
2. **Fallback.** Where none exists, use the LVDB `ref_metallicity_photometric` original, else the `ref_metallicity_isochrone` original. Either is flagged with its kind.
3. **Floor.** REPRODUCTION.md's floor applies: below the lowest tabulated [Fe/H], use the lowest value, flagged `beyond_source_range`, with no extrapolation.

**Alternatives rejected.**
- (B) The dispersion paper's own [Fe/H]: patchy coverage.
- (C) One fixed value: discards measured information.

**Data seen.** None of the metallicity values.

## D-058 — HI masses rescaled to the package distance (A5)

**Ruling (2026-10-31 10:28 MDT, JvH).** He ruled in these words: "rescale each HI mass and each upper limit by (D_package / D_Putman)², and record both distances. Why: the HI mass scales exactly as D², so this is an exact conversion, not a model. It also keeps one distance per system, as D-052 does." **Proposed by** Claude (option A, recommended). **Adopted unchanged.**

1. **Rescaling.** Each HI mass and each 5σ upper limit from Putman et al. 2021 Table 1 is multiplied by (D_package / D_Putman)². D_package is the D-052 distance. D_Putman is the table's `Dist`. Putman computes M_HI = 2.36 × 10⁵ S D² (§2, read at source in arXiv:2101.07809v1), so the conversion is exact.
2. **Record.** Both distances and the factor are stored with each system.
3. **Settled under existing rulings, stated here for the record.**
   - Helium factor: the registered default of 1.33 (Lelli et al. 2016, read at source). It is not adjustable until a published range is read (D-034).
   - Gas inside r½: half the total, flagged (REPRODUCTION.md), because Table 1 gives only total masses.

**Alternative rejected.** (B) Use the masses as printed, with Putman's distance shown. This mixes two distances in one system's g_bar.

**Data seen.** Both readings of Table 1, compared and adjudicated (`reading/gas_adjudication.md`). That includes Cassiopeia II: Putman's distance is 682 kpc and the package distance is 559.8 kpc. The conversion was not run.

## D-059 — Stellar mass-to-light route for every dwarf; metallicity fallback (A5)

**Ruling (2026-10-31 10:59 MDT, JvH).** "Go for 1a and 2a." **Proposed by** Claude (both recommended). **Adopted unchanged.** Ruled after the Woo 2008 and metallicity readings were compared. No mass-to-light value, g_bar or g_obs had been computed.

1. **One route for all.**
   - Every A5/A7 system takes Υ_V from the frozen metallicity interpolation: REPRODUCTION.md route (b), at the D-057 [Fe/H].
   - Woo et al. 2008 data-set "b" values are shown as labelled alternatives where they exist (30 systems). They enter the Υ_V range as D-039 item 3 provides.
   - Route (a) is not used. Its condition, "a cited star-formation-history value per system", cannot be verified. Woo assigns M*/L by type and data availability (Table 3, Cases 1–3) and does not print which case applies to each galaxy (both readers, `reading/feh_adjudication.md`).
2. **Metallicity fallback.** Some plotted systems have no LVDB metallicity original. For these, use the mean spectroscopic [Fe/H] printed by the system's dispersion original, read twice and flagged `feh_from_dispersion_paper`. Where that paper prints none, the system is recorded and not plotted. At the time of ruling there are ten such systems: And VI, XI, XII, XIII, XVII, XX, XXII, XXIII, XXVII and Cassiopeia II. Their originals are Collins 2013, and Tollerud 2012 for And XIII.

**Reason.** One method for every system avoids a split by which galaxies happen to be in Woo's table. The fallback is still a spectroscopic measurement from an original paper.

**Alternatives rejected.**
- (1B) Woo values as printed, labelled: the method per galaxy is unknown.
- (2B) Not plotted: discards a measurement that exists.
- (2C) The lowest tabulated model value with the full range: assumes an unmeasured metallicity.

**Data seen.**
- Both readings of the D-057 originals and of Woo 2008 Table 1.
- The list of plotted systems without a metallicity original.

## D-060 — Stellar mass-to-light range for dwarfs: an envelope (A5)

**Ruling (2026-10-31 11:06 MDT, JvH).** "Proceed with envelope." He restated the rule and its reason and cost as proposed. **Proposed by** Claude (option A, recommended). **Adopted unchanged.** This makes D-039 item 3 concrete for dwarfs.

1. **Default.** The default is unchanged. It is the BC03 + Chabrier-disk (M/L)₁ of McLaughlin & van der Marel (2005), interpolated at the D-057/D-059 [Fe/H] by the frozen `aeg.ml_interp`.
2. **Metallicity interval.** The interval is [Fe/H] ± s.
   - s is the intrinsic spread the metallicity original prints.
   - Where no spread is printed, s is the [Fe/H] error, using the larger of the two sides.
3. **Lower bound.** Take the smallest value of ((M/L)₁ − e_(M/L)₁) over the interval, then multiply by 0.90 and by 0.81.
   - 0.90: the two population-synthesis codes agree within about 10% in Υ_V (McLaughlin & van der Marel 2005 §3.1).
   - 0.81 = 1.3/1.6: Woo et al. (2008) median Υ_V from colours against from star-formation histories (`docs/sources/stellar-ml-2026-10-29.md`).
4. **Upper bound.** Take the largest value of ((M/L)₂ + e_(M/L)₂) over the interval, the Salpeter IMF column, then multiply by 1.10.
5. **Beyond the table.** Outside the tabulated [Fe/H] range the end values apply, flagged `beyond_source_range`. Nothing is extrapolated.

**Reason (JvH).** "These are alternative models, not random errors. An envelope shows their honest combined reach, and every factor traces to a printed number." **Cost:** a wide range, about a factor of 2 to 3 end to end.

**Alternative rejected.** (B) Quadrature, with the IMF as a separate one-sided term. It treats model systematics as independent random scatter.

**Data seen.**
- The McLaughlin & van der Marel table's metallicity span (lowest [Fe/H] −2.29).
- The count of plotted systems below that floor (26 of 64).

No mass-to-light value, g_bar or g_obs of a dwarf had been computed.

## D-061 — Boötes III: structural fit and luminosity (A5)

**Ruling (2026-10-31 12:27 MDT, JvH).** "Go with 1a and 2a." **Proposed by** Claude (both recommended). **Adopted unchanged.**

1. **Structure.** Use the standard single-component Plummer fit of Moskowitz et al. 2020 ("1-Plummer", DECaLS: r_h = 33.03′, ε = 0.33, θ = 278.91°). The paper marks no fit as adopted. D-052's fixed order names Plummer, and the paper calls this one "the standard 1-Plummer profile". The three-component fit (r_h = 32.45′) is recorded as an alternative.
2. **Luminosity.** L_V comes directly from Correnti et al. 2009's M_V = −5.8 ± 0.5, with no distance correction, flagged `mv_distance_independent`. The paper derives M_V from the count of core-helium-burning stars and states that this estimate is independent of distance.

**Alternatives rejected.**
- (1B) The three-component fit: not the profile D-052 names.
- (2B) Not plotting the system: the magnitude needs no distance.

**Data seen.** Both readings of Moskowitz 2020 (the four Boötes III fits) and of Correnti 2009. No g_obs or g_bar had been computed.

**Items 3–7, ruled 2026-10-31 (JvH, by selecting the recommended option for each).** Each value is flagged on the point.

3. **Muñoz 2018 (20 systems).** m_V,0 = M_V + 5 log₁₀(D / 10 pc), where D is the paper's Table 1 adopted heliocentric distance. Flag: `mv_distance_from_table1`. The paper does not tie Table 6 M_V to Table 1 in a sentence. It states that its luminosity functions use "the adopted … distance information".
4. **Leo I distance (Stetson 2014).** The paper prints a range that depends on the assumed metallicity: 22.06 ± 0.08 to 22.25 ± 0.07. Use the midpoint, 22.155, with errors of −0.175 and +0.165, which span both ends and their errors. Flag: `distance_range_midpoint`.
5. **Phoenix.** Use the paper's adopted modulus, 23.1 ± 0.1 (van de Rydt 1991), for its M_V = −9.9 ± 0.4. Flag: `mv_modulus_assumed`.
6. **Leo T.** Use the headline red-clump modulus, 23.1 ± 0.2 (de Jong 2008), for M_V ≃ −8.0. Flag: `mv_modulus_assumed`.
7. **Tucana V.** Use the Table 6 distance, 55 (+3/−8) kpc (Simon 2020), for the M_V,0 in the same table. Flag: `mv_modulus_assumed`.

**Reason (items 3–7).** Where the paper prints the value, use it over dropping the system, and flag it on the point.

**Alternatives rejected.**
- Not plotting the systems.
- For Leo I, the end of the range at the metallicity nearer the D-057 value.

**Data seen.** Both residual readings (`reading/residual_adjudication.md`). No g_obs or g_bar had been computed.

## D-062 — And XII dispersion at zero; Pegasus IV radius (A5)

**Ruling (2026-10-31 14:06 MDT, JvH).** "1. Plot the upper limit. 2 use circularized radius." **Proposed by** Claude. **Adopted.**

1. **And XII.** Collins 2013 gives σ = 0.0 (+4.0) km/s and states no limit. It is plotted as an upper limit at σ = 0.0 + 4.0 = 4.0 km/s, the 1σ upper end, flagged `limit_from_1sigma_upper_error`. The level is recorded as "1σ upper error (no limit stated)".
2. **Pegasus IV.** Cerny et al. 2023 prints the ellipticity only as a 95% upper limit (< 0.41), so a √(1 − ε) is undefined. Use the circularised (azimuthally averaged) r_h that the paper prints in Table 1: 1.55 (+0.29/−0.24) arcmin. This replaces a_h = 1.60′ with ε = 0.

**Reason.**
- Item 1: a best value of zero cannot be placed on a logarithmic axis. Its printed upper error bounds σ at the level the paper gives.
- Item 2: the paper's own circularised radius is the quantity R_h is meant to be, and it needs no assumed ellipticity.

**Alternatives rejected.**
- Recording And XII only.
- Keeping ε = 0 for Pegasus IV, which would overstate R_h by up to ×1.30.

**Data seen.** The computed tables of PR #83 (62 plotted g_obs and g_bar values). These rulings were proposed from the inputs, not from any acceleration.

## D-063 — A6·strong lensing: eight method rulings

**Ruling (2026-10-31 17:29 MDT, JvH).** "Rule as recommended." **Proposed by** Claude (search log A6 §2a). **Adopted** without change.

1. **Stellar M/L from spectra.** A photometric luminosity times a stellar-population M/L fitted to spectra, with a fixed named IMF and named population models, is an accepted baryonic input. An M/L from an assumed age and metallicity range is also accepted, with the range carried as an assumption range. IMF-free spectral fits are never defaults. This clarifies "stellar mass from photometry" in protocol §2 (deviation #21).
2. **Einstein radius from half the image separation** is accepted as a lens model, with `model_dependence` "SIS from image separation". Where a full model of the same system exists, that model is the default. Single-image limits are recorded, not plotted, in v1.0.
3. **Priors that use the system's own velocity dispersion** count as inputs derived from the system's own kinematics (deviation #6).
   - Stellar masses fitted with a metallicity prior from the σ–metallicity relation at the lens's own σ (SLACS IX) are recorded and shown as a flagged alternative, never the default.
   - Systems whose source redshift used the velocity dispersion (SL2S) are recorded, not plotted.
4. **Several lens models and stellar-mass sources for the same lenses.** The observed default is the Einstein mass, and other lens models are shown as alternatives. A precedence rule for both sides is written and hash-frozen before any table is opened.
5. **Redshifts and confirmation.** An Einstein mass needs measured lens and source redshifts; systems without a spectroscopic source redshift are recorded, not plotted. Candidates count only when confirmed. Restricted releases are held until public.
6. **Galaxy or group.** The source's own label is used where sources agree.
   - A6: the model has one main deflector (with external shear or minor perturbers).
   - A8: the source models several group members, or calls it a group lens.
   - A7 "ambiguous": the sources disagree (as deviations #7 and #15).
7. **Stellar mass printed as a fraction of the lens mass** (XLENS I). Fraction × the published Einstein mass is accepted, flagged.
8. **Licence route for SLACS.** The original (SLACS IX and its VizieR table) is the source of record and is cited. The CC BY 4.0 copy on Zenodo is used for redistribution only after a value-by-value check that it matches.

**Reason.**
- Items 1 and 7: the protocol's wording was written to exclude lensing and dynamical masses, not to exclude population M/Ls measured from spectra.
- Items 2, 4 and 5: every plotted point keeps a lens model, measured redshifts and a stated model dependence, with alternatives visible.
- Item 3: applies deviation #6 consistently.
- Item 6: follows the kind rules already used for star clusters and dwarfs.
- Item 8: follows D-004.

**Alternatives rejected.**
- Excluding spectroscopic M/Ls, which would lose every lens below z ≈ 0.07.
- Treating priors as minor and accepting them silently.
- Choosing one lens model per system without showing the others.

**Data seen.** Search log A6 and the two screening readings: metadata, abstracts, methods and table headings only. No data table was opened and no mass, M/L or result was read.

**Still open.** The protocol §5 projection ruling (baryons projected, or lensing deprojected), which is needed before the first lensing package.

## D-064 — Lensing projection: project the baryons (protocol §5)

**Ruling (2026-10-31 17:40 MDT, JvH).** Option (a), as recommended. **Proposed by** Claude (2026-10-31, with option (b) set out beside it). **Adopted.** JvH's words: "Project the baryons. Compare the lensing mass with the stellar mass inside the same projected radius, and express both as G·M/R_E² labelled 'projected'."

1. For galaxy-scale strong lensing (A6), the observed side is the projected mass inside the Einstein radius, M_E. The baryonic side is the projected baryonic mass inside the same cylinder of radius R_E. Both are expressed as G·M/R_E², labelled **projected**.
2. g_obs/g_bar is then exactly M_E / M_bar(<R_E): no mass-profile model enters either side.
3. Projected points carry their own mark and label on the map and in downloads (`projection = projected`). They are never merged with 3D accelerations without that mark.
4. R_E in kpc and M_E use the source's own cosmology, registered where it enters (D-029); the ratio does not depend on it to first order, because both masses scale with the same distances.
5. Applies to A6·strong lensing now. Other lensing cells (A8, A9) get their own ruling when they arrive, with this one as the starting proposal.

**Reason.** It compares like with like (two measured masses in the same projected aperture), adds no profile assumption, and keeps the comparison exact. The cost, that these points are a different quantity from 3D accelerations, is handled by marking them, not by converting them.

**Alternatives rejected.** (b) Deprojecting the lensing mass with an assumed density profile: every point would depend on the profile chosen.

**Data seen.** Search log A6 and the screening readings: metadata and methods only. No lensing mass or stellar mass was read.

**Note.** D-039 had named this ruling as the next blind one. D-040 since replaced blind rulings with recording the proposer, so it was ruled with a recommendation, recorded above.

## D-065 — A6·strong lensing precedence rule (frozen)

**Ruling (2026-10-31 17:43 MDT, JvH).** "Approved as written." **Proposed by** Claude (`docs/methods/A6S_PRECEDENCE.md`, under D-063 item 4 and D-064). **Adopted** without change. Frozen by hash in `data/frozen/a6s-precedence.json`.

What the rule covers:
- who is plotted;
- which lens model is the default (originals first; full models over image-separation estimates);
- which stellar mass is the default (inside R_E; Chabrier/Kroupa default with the Salpeter value as the top of the range; no priors using the lens's own σ; then more bands, a per-object fit, and the most recent);
- the gas route;
- the tests.

**Reason.** It fixes every choice between published values before any value is read, as D-063 item 4 requires.

**Data seen.** Search log A6 and the screening readings only. No lensing table was opened.

## D-066 — The epoch cut for v1.0 plots (applies D-033 item 5)

**Ruling (2026-10-31 18:49 MDT, JvH).** "Rule as recommended. Be a good scientist." **Proposed by** Claude (2026-10-31, option (a)). **Adopted.**

1. **Per-system redshift.** A system with its own redshift (a lens galaxy, a cluster) is plotted in v1.0 only if that redshift, as printed by the source, is below 0.30 exactly.
2. **Above the cut.** Systems at z ≥ 0.30 are recorded in full, flagged `epoch_gap_v1`, and counted on the Coverage page as part of the documented cosmic-epoch gap.
3. **Scope.** The cut applies to every cell whose systems carry a per-system redshift: A6·strong lensing, A9, and later cells. It adds a condition to the who-is-plotted list of D-065 §1. The frozen file is not changed; this decision is the amendment.
4. **Not covered: stacked samples whose bins span a redshift range** (the KiDS-1000 package and any A9 stacks under D-067 item 2). Changing what an existing package shows is a separate decision. Claude proposes it with the KiDS lens redshift distribution read at source, and it returns to JvH. Until then nothing already published changes.

**Reason.** D-033 item 5 set the gap but not the line. An exact cut on the printed redshift is fixed before any value is seen, and leaves no case-by-case judgement after.

**Alternatives rejected.** An approximate threshold decided per case.

**Data seen.** Search logs A6 and A9 (redshift ranges as stated in the readings). No masses or results.

## D-067 — A9 method rulings: joint fits, stacks, projection for clusters

**Ruling (2026-10-31 18:49 MDT, JvH).** "Rule as recommended. Be a good scientist." **Proposed by** Claude (`docs/sources/screening-A9/adjudication.md`, QA1–QA3). **Adopted.**

1. **Joint fits.** A lensing profile fitted jointly with stellar dynamics, X-ray hydrostatics or member-galaxy dynamics in one model is not used as the observed side. A record is usable only where the source also publishes a lensing-only (or dynamics-only) profile. Joint-fit products are recorded, not plotted. This follows the standard: channels are never merged by default.
2. **Stacked profiles.** A stack is plotted only as a population average (content type `population_average`), and only where the baryonic side is stacked over the same clusters with the same weights. Otherwise it is recorded.
3. **Projection for clusters** (extends D-064 to A9 lensing). The lensing side stays projected, and the gas is projected onto the same cylinders.
   - The projection integrates only over the radial range the source measured.
   - The contribution from beyond that range uses the source's own fitted model, as a registered assumption with its share shown per point.
   - Points whose outer contribution cannot be bounded this way are recorded, not plotted.

**Reason.**
- Item 1 keeps the dynamics and lensing channels separate.
- Item 2 compares like with like.
- Item 3 keeps the comparison in projection without a mass-profile model on the lensing side, and makes the one unavoidable extrapolation explicit and visible.

**Alternatives rejected.**
- Joint fits as the observed side.
- Stacks paired with per-cluster gas.
- Deprojecting the lensing.
- Silent extrapolation of the gas.

**Data seen.** Search log A9 and the two screening readings: metadata and methods only.

## D-068 — Stars in clusters: measured, searched for, never silently modelled; X-COP's modelled stars reported

**Ruling (2026-10-31 19:03 MDT, JvH).** "I agree on all fronts. Please proceed." **Proposed by** Claude (2026-10-31, in answer to "as a good scientist, what do you recommend?"). **Adopted.**

1. **A9 needs measured stars.** Before the A9 precedence rule is frozen, a logged search for stellar-mass sources covering the eligible A9 clusters below z = 0.30 is run, with its brief committed first. The five X-COP clusters with modelled stars are added to that search. Only clusters still without measured stars afterwards are recorded, not plotted.
2. **Modelled stars** (D-034) are shown only as a labelled alternative, never the default, and only where the model does not use the cluster's own total mass.
3. **X-COP.**
   - The modelled stars of A1644, A2255, A3158, A3266 and RXC1825 are normalised by the hydrostatic M500 (D-022 item 3). That conflicts with deviation #6, which was ruled the day after D-022.
   - The conflict is reported as known issue #91 and appears on the Known issues page.
   - Where measured stellar masses are found, they replace the model in the data standard 2.0 re-issue. Where none are found, JvH rules whether those rows stay plotted as labelled "modelled" or become recorded only.
   - The 7 clusters with measured stars (Ghizzardi et al. 2020) are unaffected.
4. **Site.**
   - Clusters measured by several channels (X-ray hydrostatic, lensing, member galaxies) get a system page showing each channel's profile side by side, each marked, never averaged.
   - Every point shows whether it is projected or 3D, and whether its stars are measured or modelled, by mark, legend and tooltip.

**Reason.**
- Leaving stars out, or modelling them from the total mass, biases g_bar in a known direction or makes it circular.
- Searching before excluding keeps coverage without lowering the standard.
- A problem found in one's own published data is reported at once.
- Showing channels side by side is both the honest display and the most informative one.

**Correction recorded.** Claude's recommendation said the X-COP stars would be replaced "with measured stellar masses (Ghizzardi et al. 2020)". On checking D-022: Ghizzardi et al. 2020 covers the 7 clusters that are already measured, not the 5 modelled ones. Item 3 above states the plan correctly.

**Data seen.** D-022 and D-023 and the X-COP package's status columns (counts of measured and modelled rows). No masses were read.

## D-069 — No summing of member-galaxy catalogues for cluster stellar masses (v1.0)

**Ruling (2026-10-31 19:49 MDT, JvH).** "We'll do no for summing member catalogues." **Proposed by** Claude (`docs/sources/screening-S9/adjudication.md`, QS4, option (a)). **Adopted.**

In v1.0, the Atlas does not build a cluster's stellar mass by summing a published catalogue of member galaxies, or by integrating a published stellar mass function. Such records are kept as inputs and leads, coded X for the baryonic side.

**Reason.** Summing needs the Atlas's own membership and completeness corrections, which is new analysis, not reading. The same line was drawn for star clusters and dwarfs, where velocity dispersions are never computed from individual stars.

**Effect.**
- A1644 (X-COP) has no eligible measured stellar mass.
- S1b, S1c, S19, S13b and S13f become X for the baryonic side.

**Data seen.** The stellar-mass screening readings: metadata and methods only.

## D-070 — X-COP clusters without measured stars: recorded, not plotted (2.0 re-issue)

**Ruling (2026-10-31 19:50 MDT, JvH).** "I'll say yes." **Proposed by** Claude. **Adopted.**

1. **RXC1825 and A1644** (no measured stellar mass found; D-068, D-069) are **recorded, not plotted**, in the data standard 2.0 re-issue of `aeg-d-xcop`. Their only available stellar model is normalised by the cluster's own hydrostatic M500, which D-068 item 2 forbids even as an alternative. Leaving stars out is forbidden by protocol §1.7. Each system page states the reason. A cluster returns to the map if measured stellar masses are published.
2. **A2255** gets measured stars from Laganá et al. 2011. Their Salpeter values are converted to the Chabrier default by a registered ratio, read at source. This waits on a check of whether the sources call A2255 a merger (A10).
3. **A3158 and A3266** get measured stars from the OmegaWINGS profiles, once the IMF is confirmed at source (QS2).
4. **Until the re-issue,** the current v1 rows stay as published and are marked by known issue #91. The pre-release data are not patched by hand.

**Reason.** Neither a circular model nor an omission may stand in for measured stars. Recording the cluster with its reason keeps it visible and honest.

**Data seen.** The stellar-mass screening and coverage table (names, codes); D-022 and D-023.

## D-071 — Cluster stars from printed luminosity × the Atlas's registered stellar M/L

**Ruling (2026-10-31 20:17 MDT, JvH).** "Yes." **Proposed by** Claude (2026-10-31, option (a)). **Adopted.**

A cluster's stellar mass counts as **measured** (D-034) when it is the luminosity printed by the source times the Atlas's own registered stellar-population mass-to-light ratio. The luminosity covers the brightest cluster galaxy plus members, with the source's own membership and completeness corrections. The ratio follows the D-039 model family: Chabrier or Kroupa default, Salpeter as the top of the range, read at source and registered per band. The source's own conversion to mass is not used where it is dynamical, or tied to M500 or another scaling relation.

Safeguards:
1. **The source's light and the source's sums only.** The Atlas sums nothing (D-069).
2. **Matched geometry.** A projected luminosity is paired only with lensing (row L), a 3D luminosity only with member-galaxy dynamics (row O), unless the source gives both. Otherwise the cluster is recorded, not plotted.
3. **One radius.** The comparison is made only at the aperture where the luminosity is measured; no stellar profile shape is assumed. An aperture set by a scaling relation is used as a radius and flagged.
4. **Missing light.** Intracluster light the source did not measure gets a registered range, as `icl_fraction` for X-COP. Its default and range are read at source.

**Reason.**
- It is the method already used for star clusters and dwarfs.
- It removes the circularity at its root: the light is measured, and the conversion does not use the cluster's dynamics.
- At the radii compared, gas dominates the detected baryons, so the stellar ratio's range moves g_bar modestly. The slider shows by how much, computed from the data.

**Cost.**
- Most clusters get one point, at their measured aperture.
- The stellar-mass sources are re-screened for printed luminosities, under a brief committed first.

**Alternative rejected.** Keeping only sources that print stellar masses with an acceptable conversion (about 7 to 14 clusters).

**Data seen.** The stellar-mass readings and the coverage table: names, codes, methods. No luminosities or masses.

## D-072 — Round L rules: printed components, BCG by method, faint-end limit, magnitudes, deprojection, precedence

**Ruling (2026-10-31 20:49 MDT, JvH).** "Proceed as recommended." **Proposed by** Claude (2026-10-31, QL1–QL6 in `docs/sources/screening-L9/adjudication.md`). **Adopted.**

1. **Printed components (QL1).** The Atlas may add a source's own printed cluster-level components when the source defines them as disjoint and they share one aperture (e.g. BCG + red members + blue members). This is arithmetic on the source's cluster totals, not a sum over a member catalogue (D-069), and Test 3 checks it. A total is never recovered by dividing a printed luminosity by a printed fraction.
2. **BCG not stated (QL2).**
   - A direct sum over all galaxies or members in the aperture, with no stated exclusion, includes the BCG. It is flagged "BCG by method".
   - A total that is only an analytic integral of a fitted Schechter function, with no separate BCG term, counts as members only and is not used.
3. **Faint end (QL3).**
   - Accepted: a sum truncated at a stated faint limit at least 2 mag fainter than M*, flagged with its limit. Where the source quantifies the missing faint light, it is shown as a range.
   - Not used: bright-only sums (a limit brighter than M* + 1).
   - The Atlas does not model missing light.
4. **Magnitudes and evolution (QL4).**
   - An absolute magnitude in a named band counts as a printed luminosity. It is converted with that band's solar absolute magnitude, read at source and registered.
   - An observed-frame apparent magnitude does not count.
   - A luminosity the source has evolution-corrected is paired with the stellar M/L for the epoch it was corrected to.
5. **Deprojection (QL5).** A luminosity deprojected by the source's own model counts as 3D and pairs with row O. It is labelled `model_dependence` with the source's assumption.
6. **Precedence (QL6),** written into `docs/methods/A9_PRECEDENCE.md`:
   1. the source's measured stellar mass (route a), then luminosity × registered ratio (route b);
   2. within route (b), near-infrared bands first;
   3. a team's later analysis of the same data supersedes its earlier one;
   4. projected values pair with row L, 3D values with row O.

**Reason.**
- Each rule keeps the light measured by the source and the conversion independent of the cluster's dynamics, consistent with D-069 and D-071.
- QL2 follows what each method actually counts. A Schechter integral replaces the brightest galaxy, often the largest single component, with the fitted form.
- Near-infrared first because the stellar-population ratio varies least there.

**Effect on codes.**
- E: L2, L8, LV3, S6 (QL2); L10, L23b, S3a (QL1).
- X: L4, S4b, S4d (QL2); S10a (QL4).

**Alternative rejected.** Strict QL2 (an explicit BCG statement required), which would also exclude L2, L8, LV3 and S6.

**Data seen.** Names, codes, methods, column lists and text describing methods. No luminosities or masses.

## D-073 — A9 galaxy-cluster precedence rule (frozen)

**Ruling (2026-10-31 21:09 MDT, JvH).** "Approved." **Proposed by** Claude (`docs/methods/A9_PRECEDENCE.md`, under D-064, D-066, D-067, D-068, D-071 and D-072). **Adopted** without change. Frozen by hash in `data/frozen/a9-precedence.json`.

What the rule covers:
- **Who is plotted:** A9 kind, printed z < 0.30, a lensing-only (row L) or dynamics-only (row O) observed side, measured gas, measured stars, star geometry matched to the channel, and no scaling-relation inputs.
- **The observed side:** originals first; binned before fitted; rows L and O never averaged.
- **The gas:** X-COP, then CHEX-MATE, then the survey's own source; projected for row L, 3D for row O.
- **The stars:** route (a), stellar mass from photometry, or route (b), printed luminosity × the registered ratio, with the D-069, D-071 and D-072 rules and the per-cluster order; intracluster light as a registered range; modelled stars only as labelled alternatives (#91).
- **The tests.**

**Reason.** It fixes every choice between published values before any A9 value is read. The coverage table (`docs/sources/screening-L9/coverage-A9-v3.md`) shows the rule leaves about 79 clusters with stars that can be paired with an observed side, before the gas check.

**Data seen.** The search logs, screening readings, coverage tables (names, redshifts, codes, methods) and catalogue column lists. No A9 table, luminosity or mass was opened.

## D-074 — A9 route: case studies, a LoCuSS one-radius layer, and a CHEX-MATE watch

**Ruling (2026-10-31 22:07 MDT, JvH).** "Proceed as recommended in this analysis." **Proposed by** Claude (2026-10-31, option E, after `docs/sources/screening-L9/gas-coherence-A9.md`). **Adopted.**

1. **No A9 population profiles for now.** No programme supplies an observed side, stars and a gas density profile for the same clusters below z = 0.30 (gas-coherence record, PR #92).
2. **Case studies** (content type "case study"), about eight clusters whose inputs are all published:
   - Member dynamics with X-COP baryons: A85, A2142, ZwCl 1215.
   - Lensing: A1689, A1835, A2390, MS 1455+22.
   - Coma: both channels.
   - Each page shows every channel, every baryon component, and every centre and aperture with their offsets. A case study is never merged into the population map.
3. **LoCuSS layer, one point per cluster at r500,WL**, with two scoped rule changes that apply to this layer only:
   - (a) **3D comparison.** The observed side is the source's 3D lensing mass from its NFW profile fit, labelled `model_dependence`. This replaces D-067 item 3 (project the baryons) for LoCuSS, whose gas is published only as 3D masses within the aperture.
   - (b) **Stars as an upper bound.** The projected K-band light (S6) × the registered ratio is used as an upper bound on the 3D stars, flagged as a one-sided bias (g_bar slightly high, so the discrepancy slightly low). This replaces D-071 safeguard 2 for this layer.
   - The aperture comes from the cluster's own lensing mass: radius only, flagged.
   - The points carry their own mark ("one radius").
   - A spec is written and hash-frozen before any LoCuSS table is opened.
4. **CHEX-MATE watch.** When its density profiles are released, a coherent lensing population (19 clusters) is screened as a later version.
5. **Funnel page.** It shows the A9 counts from the search to the plot, with the reason at each step.

**Order:**
1. A6 packaging.
2. The X-COP case studies.
3. The LoCuSS spec, frozen, then packaged.
4. The other case studies.
5. The funnel page.

**Reason.**
- Coherent sources over a mosaic. LoCuSS is the most coherent sample found: one team, one BCG centre, one aperture, all inputs printed in tables.
- Case studies give depth that can be checked by hand.
- Every departure from the general rules is scoped to one layer, labelled, and one-sided where it biases.

**Disclosure.** The two LoCuSS rule changes were proposed after the coverage (names, codes and methods) was seen, not after any value.

**Alternatives rejected.**
- Case studies only: too thin to show the cluster regime.
- XXL from figures: tier 3, and its centres differ in kind.
- Waiting for releases or author data.

**Data seen.** Coverage and gas-coherence records only: names, redshifts, codes, centres, apertures and methods. No masses, luminosities or densities.

## D-075 — A6 strong lensing: rulings on the adjudication (gas, fallback record, input forms, conventions, IMF and profiles)

**Ruling (2026-11-01 08:29 MDT, JvH).** "Proceed as recommended." **Proposed by** Claude (2026-11-01, five decisions in reply to Q1–Q14 of `data/packages/aeg-d-strong-lensing/v1/reading/adjudication.md`). **Adopted.**

1. **Gas.** No A6 point is plotted until the gas term inside R_E rests on a quoted literature measurement. Labelling g_bar "stars only" is rejected (protocol §1.7: no omission of a present component).
   - Next, a logged search for measured gas masses (hot X-ray gas, HI, molecular gas) inside about the effective radius of early-type galaxies, with its plan committed before it is run.
   - From it, a registered default and range is proposed to JvH and shown with a slider.
   - The five systems whose sources state gas negligible (R28, R25, R32) keep those statements as quoted source assumptions (Q14).
2. **Fallback record.** Where a system's default record cannot supply a quantity the frozen rules require, the next-ranked eligible record in the frozen ranking (inventory §2) is the default for that system, flagged `fallback_record`. This covers:
   - J0946+1006 (R66 tPIEMD) → R13;
   - J1538+5817 (R49 has no Chabrier or Kroupa value) → R13;
   - J0403−0239: R29's matched pair (one radius, cosmology and redshifts), R27 shown as the alternative;
   - SNL-1 (R33 MGE): the next eligible stellar-mass record.

   No tPIEMD or MGE code is written for v1 (Q2, Q6, Q7, Q8).
3. **Input forms already covered by D-063.**
   - The SNELLS masses inside half the image separation, which the cited source uses as its Einstein radius (D-063 item 2), are accepted, flagged `model_dependence` (Q1).
   - A stellar mass printed as luminosity × a stellar-population M/L with a named IMF (D-063 item 1) is computed by package code, flagged `mstar_from_L_times_ML`, and the product is added to Test 3 (Q3).
4. **Conventions**, each flagged on the point:
   - a printed Ω_Λ = 1 − Ω_m is flat;
   - a cosmology given only by name or reference uses the numbers in the named paper, read at source;
   - R5's stated survey-wide 2% error on θ_E is carried, flagged `sample_level_error`;
   - where no error is printed, `no_uncertainty`;
   - NGC 6505 uses its spectroscopic z = 0.04243 (Q4, Q12, Q13).
5. **IMF and light profiles.**
   - SLACS (R13): Chabrier–BC03 is the default, Salpeter–BC03 the top, and the Maraston 2005 pair an alternative (Q5).
   - The Salpeter top elsewhere is the source's own printed conversion where it gives one; otherwise the model paper's ratio, read at source (Q11).
   - S4TM uses R10's printed de Vaucouleurs fit for the profile step, flagged `mstar_in_RE_from_profile` and `profile_differs_from_mass_photometry` (Q9).
   - SL2S uses the CFHT fit, the same photometry as its masses (Q10).
   - **Profile-step check (reported, not pass/fail):** for SLACS, R13 prints both totals and masses inside R_E. The §3.1 profile step is run on the SLACS totals and compared with R13's printed values, and the result is shown on the S4TM and SL2S pages.

**Reason.**
- Each choice either applies a rule already frozen (D-063, D-065) or picks the option that keeps one cylinder, one cosmology and one source.
- Item 2 replaces four case-by-case choices with one rule set before any value was seen.
- The gas term is the one physical gap, so it is filled from measurements, not from a label.

**Data seen.** The adjudicated input values of the systems below z = 0.30 (Einstein radii and masses, stellar masses, M/L, luminosities, profile parameters). No g_obs, g_bar or ratio was computed, and nothing was plotted.

## D-076 — A6 strong lensing: gas term, Salpeter top for S4TM, SNL-1 record, data standard 2.1.0

**Ruling (2026-11-01 09:49 MDT, JvH).** "Proceed as recommended." **Proposed by** Claude (2026-11-01, from `data/packages/aeg-d-strong-lensing/v1/reading/gas/adjudication_gas.md`). **Adopted.**

1. **Gas term (option G1).** For every A6 system, as a fraction of M*(<R_E):

   | Component | Default | Range | Evidence |
   |---|---|---|---|
   | hot X-ray gas | 0.12% | 0.015–2.5% | 28 same-aperture gas and stellar measurements of early-type galaxies, 25 detected |
   | cold gas (molecular plus atomic) | 0 | 0–2% | molecular: 56 measurements, 16 detected, top from a published bound of about 1%; atomic: top from a flagged sample bound of about 1% |
   | **total** | **0.12%** | **0.015–4.5%** | |

   Radii are never rescaled. A single-dish beam counts as half its printed width, flagged. Non-detections are kept as limits.

   - The term is registered as an assumption with a slider, with the measurement table and quotes in the adjudication file.
   - The five systems whose sources call gas negligible (SNL-0, SNL-1, SNL-2, J1436+4943, J1701+3722) take the same term; the source statements are shown as notes.
   - Rejected: G2, a hot-gas default of 0.38% from lens-mass galaxies only, whose masses are high by method.
2. **Salpeter top for S4TM.** R30's printed FSPS factor (Chabrier masses divided by 0.61, i.e. × 1.64), read at source. The other printed conversions span 1.55–1.71. SL2S uses its own printed Salpeter masses.
3. **SNL-1.** D-075 item 2 applied as written: the next-ranked record in the frozen ranking is R61. Its two values (L_F814W and Υ_ref) are confirmed by a second reader before conversion.
4. **Data standard 2.1.0.** One quantity, `einstein_mass`, is added to the observed side (§4a), with a validator test. Nothing else changes.

**Disclosure (proposer not fully blind).** While checking table layouts, the gas adjudicator saw a few lens-related printed values in its terminal:
- the first eight rows of R7 Table 4, including R7's f*,Ein from its σ-prior alternative masses;
- R61's lensing-based Υ_Rap;
- one M_DM entry in R32;
- R9's qualitative text.

None was recorded or used. The gas numbers were computed by a committed script from literature galaxies only. JvH was offered a fully blind re-derivation and ruled to proceed.

**Reason.**
- The gas term rests on measured gas and stars in the same apertures of early-type galaxies, which is what D-075 item 1 required.
- The range runs from the lowest measured value to an upper bound, so the slider shows how far gas can move g_bar.
- The Salpeter factor is printed by a source for the same model family.

**Data seen.**
- The gas measurements of the literature galaxies, and the lens inputs.
- No lens g_obs, g_bar or ratio has been computed. The adjudicator's exposures are as disclosed above.

## D-077 — First release: v0.1, marked preliminary

**Ruling (2026-11-01 11:51 MDT, JvH).** "Tag v0.1 as recommended." **Proposed by** Claude (2026-11-01). **Adopted.**

1. **The tag.** The first tag is **v0.1**, on `main` after the changelog for A6 is merged. No earlier release or tag exists.
2. **Marked preliminary everywhere it appears.**
   - The GitHub release is marked "pre-release" and titled "v0.1 — preliminary (not peer reviewed)".
   - The release notes open by saying that the data are preliminary and pre-review, and that the v1.0 gates (#16) are not met.
   - The site keeps its pre-release banner.
3. **DOI.** The release is made after JvH connects Zenodo to the GitHub organisation, so it can be archived with a DOI. If Zenodo does not archive GitHub pre-releases, a separate ruling is needed: an ordinary release with "preliminary" in its title and notes, or no DOI for v0.1.
4. **Content.** The six live datasets: SPARC, KiDS-1000, X-COP, Baumgardt globular clusters, Local Group dwarfs, and A6 strong lenses.

**Reason.** It is the project plan's first goal, a citable, versioned snapshot of what is live, labelled so nobody mistakes it for a reviewed result.

**Data seen.** Not applicable.

**Done (2026-11-01 12:24 MDT).** JvH published the GitHub release; this session is not permitted to create releases. Tag `v0.1` is on commit 3edbcd0, marked pre-release. Zenodo archived it:
- version DOI **10.5281/zenodo.23864356**;
- concept DOI (all versions) **10.5281/zenodo.23864355**.

The Zenodo record shows the preliminary note.

## D-078 — Competing-interests statement

**Ruling (2026-11-01 15:07 MDT, JvH).** "Yes, I approve." **Proposed by** Claude (2026-11-01). **Adopted.**

1. **The statement.** On the About page, in both language layers, and in the methods paper:
   > "The maintainer also works independently on theoretical physics, including questions related to the acceleration discrepancy. None of that work is used in the Atlas, by rule, and the Atlas takes no side between the accounts of the discrepancy. The maintainer has no financial interests in this work."
2. **It replaces a draft placeholder** that v0.1 was released with ("will appear here before release"). That release is corrected by this change on the live site; the archived v0.1 snapshot keeps the placeholder, and the next release carries the statement.
3. **Zenodo metadata** for future releases:
   - title "Atlas of Extra Gravitation — data release";
   - "isDocumentedBy" the frozen selection protocol (10.5281/zenodo.23780203), so the two Atlas records are linked.

   The v0.1 record gets the same link by a manual metadata edit (JvH).

**Reason.**
- Reviewers will look the maintainer up. A non-financial interest declared up front is standard practice and reads as integrity; discovered undeclared, it would read as an agenda.
- The statement names no paper or theory, and says what a reader needs before trusting a neutral atlas.

**Data seen.** Not applicable.

## D-079 — Naming of the Atlas's Zenodo records

**Ruling (2026-11-01 15:11 MDT, JvH).** "Approve." **Proposed by** Claude (2026-11-01). **Adopted.**

1. **One pattern for every Atlas record on Zenodo:** "Atlas of Extra Gravitation — {what it is}". The version goes in Zenodo's Version field, never in the title.
2. **Titles:**

   | Record | Title | Version |
   |---|---|---|
   | Protocol (10.5281/zenodo.23780203) | Atlas of Extra Gravitation — selection protocol (pre-registered 2026-10-29) | 1.0 |
   | Data release (concept 10.5281/zenodo.23864355; v0.1 10.5281/zenodo.23864356) | Atlas of Extra Gravitation — data release | v0.1 (preliminary) |
   | Methods paper (when deposited) | Atlas of Extra Gravitation — methods | — |

3. **The protocol rename is metadata only.** Its frozen files, their hashes, its DOI and its publication date (2026-10-29) do not change. Its previous title was "Atlas of Extra Gravitation: v1.0 taxonomy and selection protocol (frozen 2026-10-29)".
4. **Who edits.** The existing records are edited by JvH (or by Claude in JvH's browser with his go-ahead), as metadata edits that create no new version. Future data releases take their title from `.zenodo.json` (D-078 item 3).

**Reason.** "v1.0" in the protocol title next to a v0.1 data release, and a data release titled only with the Atlas's name, made the two records look like rival versions of one thing.

**Data seen.** Not applicable.

## D-080 — Review readiness: freeze new datasets, fidelity first

**Ruling (2026-11-01, JvH).** "1. Freeze new datasets. 2. Draft the sparc courtesy note. 3. Order: fidelity first." **Proposed by** Claude (2026-11-01). **Adopted.**

1. **Freeze.** No new dataset work (A9 clusters, A3, A5, A8 and the rest of #48) until `docs/plans/REVIEW_READINESS_PLAN.md` work packages 1–6 are done, or JvH lifts the freeze. Fixes to shipped datasets are not frozen.
2. **SPARC courtesy note.** The draft is refreshed in Dropbox (`07 AEG/05 Correspondence/Drafts/`), outside this repository. JvH sends it. The hold on author correspondence (2026-10-29) is lifted for this note only.
3. **Order.** Fidelity first (#8, #19, #9, a SPARC RAR selection view, a Reproduction page), then the error budget, an independent audit, methods, reproducibility, open issues, and outside review, as set out in the plan.

**Reason.**
- The first thing a specialist will do is compare the Atlas with the published numbers they know best. An unexplained mismatch in SPARC, the most-used dataset in this field, would be enough to dismiss everything else.
- More datasets widen the surface for that kind of error; finishing the shipped ones narrows it.

**Data seen.** Not applicable.

## D-081 — Freeze the independent audit plan before the sample exists

**Ruling (2026-11-01, JvH).** "I approve freezing the audit plan." **Proposed by** Claude (2026-11-01). **Adopted.**

1. **Plan.** `docs/audit/AUDIT_PLAN.md` and the draw script `docs/audit/sample.py` are frozen by hash (`data/frozen/audit-plan.json`). They fix:
   - the frame and sample size: four shipped packages, default rows, 5 % per package with a minimum of 10, so 234 rows;
   - the seed: a public randomness beacon pulse at least 24 hours after this ruling's merge;
   - the readers: two blind readers per row, with a fixed brief;
   - the tolerances and the codes;
   - the pass rule: zero material discrepancies and zero provenance failures;
   - the neutrality term scan and page checklist.
2. **Timing.** The audit runs after work packages 1 and 2. The frame is fixed now by measurement identifier, so later work cannot steer which rows are audited.
3. **Results** are published whether they pass or fail, and are not re-scored. Errors found become logged corrections.

**Reason.**
- The audit is only independent if its sample and rules are fixed before anyone knows which rows it will check.
- Claude has worked inside these datasets and is not a blind auditor. Fixing the plan now, and giving the reading to fresh readers, limits that.

**Data seen.** The row counts per package at commit `d102bc9`, to set the sample sizes. No values were consulted. The draw script was run once with a dummy seed ("00"), to check the counts. That draw is not the sample.

## D-082 — Audit plan version 2: the frame includes all six shipped packages

**Ruling (2026-11-01 18:44 CST, JvH).** "approve D-082, merge 103". **Proposed by** Claude (2026-11-01). **Adopted.**

1. **The error.** The audit plan frozen under D-081 lists four shipped packages in its frame. Six are shipped:
   - `aeg-d-gc-baumgardt/v1`, 64 plotted globular clusters;
   - `aeg-d-dwarfs/v1`, 64 plotted dwarf galaxies.

   Both are on the site and in the v0.1 release. Claude found the omission while building the Reproduction page, about half an hour after D-081 was merged.
2. **The fix.**
   - A new version: `docs/audit/AUDIT_PLAN_v2.md` and `docs/audit/sample_v2.py`, frozen by hash in `data/frozen/audit-plan-v2.json`.
   - It adds the two packages, with 10 rows each under the existing rule (5 %, minimum 10). The sample becomes 254 rows.
   - Nothing else changes.
   - Version 1 is kept unchanged and marked superseded.
3. **The seed** follows version 2: the first beacon pulse at least 24 hours after the merge that freezes version 2.
   - No seed had been read under version 1, and the 24 hours had not passed. So no sample existed, and nothing could have been steered.

**Reason.**
- An audit that left out a third of the shipped datasets would not support the claim it is meant to support.
- Fixing it before the seed exists costs nothing in independence. Fixing it after the draw would.

**Data seen.** Row counts of the two packages (64 default rows each). The v2 draw script was run once with the dummy seed "00", to check the counts.

## D-083 — Error budget: three-scale error model, in two phases

**Ruling (2026-11-01 19:10 CST, JvH).** "Rule as recommended." **Proposed by** Claude (2026-11-01; `docs/plans/ERROR_BUDGET_OPTIONS.md`, with the analysis given in conversation). **Adopted.**

1. **Option B.**
   - Every uncertainty is assigned one scale:
     - **point:** one measurement;
     - **system:** every point of one galaxy, cluster or lens;
     - **dataset:** every system in a dataset.
   - Error bars carry point-scale terms only.
   - System-scale terms are shown as a shift of the whole system along the direction the term actually moves it. For example, distance moves g_obs and g_bar together.
   - Dataset-scale terms are the sliders.
   - Terms are added only where a source publishes them. Where none does, the figure says "not given by the source".
   - Physical assumptions (equilibrium, hydrostatic balance, deprojection) stay named assumptions and are never folded into error bars.
   - Option C (Monte Carlo realisations) stays on the backlog.
2. **Phase 1 (no new data).**
   - Data standard 2.2.0 defines the scales, the axes each term moves, and the column contents. It is frozen before any building.
   - Then the site:
     - point-scale bars;
     - the whole-system shift view;
     - gap labels;
     - the KiDS flag wording (#64).
3. **Phase 2 (terms from sources).**
   - A new version of each package, in this order: SPARC, KiDS-1000, X-COP, dwarfs, globular clusters, strong lensing.
   - Each version's reproduction test is frozen first. It **must require g_obs and g_bar to equal the previous version's values exactly**, so that only uncertainty columns change.
   - This keeps the frozen audit (D-081, D-082), which samples the v1 rows, valid for both versions.
   - The v1 packages stay published and unchanged.
4. **Scope.** All six shipped datasets, for v0.2.
5. **X-COP profile covariance.** Ask the X-COP team for it in the courtesy note. It improves a shipped dataset and is not new-dataset work under D-080.

**Reason.**
- The size of the intrinsic scatter about the g_obs–g_bar relation is the most contested quantitative question this Atlas describes. Drawing a shared (system- or dataset-scale) uncertainty as an independent bar on every point, or adding correlated terms as if independent, changes how much scatter appears to be explained by errors. Getting the error structure right is therefore a neutrality requirement, not presentation.
- Option A labels the flaw but leaves it in the figures. Option C requires distribution shapes that most sources do not give.

**Data seen.** Error-column descriptions and median errors of the shipped packages (`ERROR_BUDGET_OPTIONS.md` §3). No source re-read.

## D-084 — Re-issued packages meet the current standard in full; data standard 2.3.0

**Ruling (2026-11-01 19:31 CST, JvH).** "Go with a please." **Proposed by** Claude (2026-11-01). **Adopted.**

1. **Option (a).** The v2 packages for SPARC (issued under 1.2.0), KiDS-1000 (1.2.1) and X-COP (1.2.1) meet the current data standard in full, not only the 2.2.0 uncertainty additions. That means:
   - the observables table;
   - the 2.0 measurement columns;
   - the descriptor fields;
   - an independent second reading of every number (D-031 item 3).

   Option (b), adding only the uncertainty table to the old packages, would have broken the standard's own versioning rules (§0) and would have needed a logged deviation.
2. **Values stay unchanged.** Each v2's reproduction test still requires g_obs and g_bar to equal v1's exactly (D-083 item 3).
3. **Data standard 2.3.0** (minor), needed by SPARC v2:
   - the baryonic quantity `v_circ_component`, a component's circular-velocity contribution as computed and released by the source;
   - the ladder step `potential_from_density`.

   SPARC releases V_gas, V_disk and V_bul, not surface densities alone. Without these, its baryonic inputs could not be recorded honestly in the 2.0 observables table. Further minor versions are proposed as KiDS and X-COP need them.
4. **SPARC's search-log field.** SPARC was admitted by D-005 in week 1, before search logs existed. Its `x_search_log` states this, and that the A1 search (#48) has not yet been run. It does not invent a search row.

**Reason.**
- v0.2 goes to specialist reviewers. Three of six datasets on an older standard would be the first inconsistency they find.
- The upgrade changes no value, so the frozen audit (D-081, D-082) still applies.

**Data seen.** The standard version stated by each shipped package, and the SPARC and KiDS source notes. No values.

**D-084 addendum (2026-11-01 20:13 CST, JvH).** "approve the SPARC test with the three amendments". `aeg-d-sparc/v2/REPRODUCTION.md` is frozen on merge (`data/frozen/sparc-v2-reproduction.json`), with three amendments proposed by Claude:
1. `model_dependence` = `observable_form` only for D512-2, D564-8 and D631-7, whose gas profiles are assumed. Every other row is `none`. A rule for the label that applies across all datasets is issue #110.
2. The 25 % Υ⋆ scatter is assigned to the system scale, and the uncertainty-terms table says that this assignment is the Atlas's, because the source does not specify.
3. The measured [3.6] surface brightnesses (SBdisk, SBbul) are recorded as observables alongside the source's velocity components.

**Data seen.** None from v2; no v2 value has been computed.

**D-084 correction (2026-11-01, Claude).** Item 4 says "the A1 search (#48)". The cell for disc galaxies is **A4** (late-type and irregular galaxies, `docs/plans/TAXONOMY.md`); A1 is wide binaries. The SPARC v2 descriptor states A4. The frozen `aeg-d-sparc/v2/REPRODUCTION.md` (test 10) repeats "A1". It is not edited, and the mismatch is reported as a deviation in the v2 result. The test's intent is unaffected: no search row is invented, and #48 is pending.

## D-085 — A Patterns section, after the error-bar work

**Ruling (2026-11-02 06:10 CST, JvH).** "Ok let's clean up what we need to to start generating a great patterns page. As such we should add to the list: Sancisi's law / Renzo's rule — features in the baryonic distribution correspond to features in the rotation curve; Central Density Relation." Read as adopting Claude's recommendation (2026-11-02 06:06: a Patterns section, built after the D-083 site work, option (a)), with two patterns added by JvH. **Proposed by** Claude (P1–P3, rules, sequence) and JvH (P4, P5). **Adopted.**

1. **Patterns section.** Pages for five observed regularities: the radial acceleration relation; the baryonic Tully–Fisher relation; flat rotation curves; the central density relation; Sancisi's law ("Renzo's rule"). Plan: `docs/plans/PATTERNS_PLAN.md`.
2. **Rules.**
   - Describe, do not fit. Published fits appear only as credited overlays, offered on equal terms across groups.
   - Holds and fails shown with equal prominence.
   - Reproduce the authors' published version under a frozen test before extending.
   - Criteria frozen before plotting.
   - No interpretation on pattern pages.
3. **Sequence (option (a)).** The D-083 phase-1 site work comes first, then a page template and the readings at source, then P1, P2, P3, P4 and P5.
4. **Review.** Drafts go to the anchor papers' authors and to at least one group working on galaxy-formation explanations of the same relations. Whom to invite is JvH's decision when drafts exist.
5. **Not new datasets.** All five use SPARC or data already shipped (D-080 freeze unaffected).
6. **Scope narrowed (2026-11-02 06:20 CST, JvH):** "let's just do the first 3 and save 4 and 5 for later." P1–P3 (RAR, BTFR, flat rotation curves) are built now. P4 (central density relation) and P5 (Sancisi's law) are deferred: they stay in the plan, and nothing is read or built for them until JvH reopens them.
7. **Order of work (2026-11-02 06:57 CST; delegated: JvH asked "What would a good scientist do?").** Claude's call:
   1. freeze the P2/P3 criteria and reproduction test first;
   2. then KiDS-1000 v2;
   3. then the page template with the P2 and P3 pages;
   4. then P1 (the RAR) last.

   **Reason.**
   - A pre-registered criterion is blind only while the result is unseen, so freezing it first protects the most.
   - P2 and P3 use SPARC alone, while P1 needs all six datasets with clean error scales, which needs KiDS v2.

   **Finding.**
   - The 2016 BTFR Letter's sample predates SPARC, and the Letter has no per-galaxy table. It is kept for the V_f algorithm only.
   - The anchor is Lelli et al. 2019 (MNRAS 484, 3267), which publishes `BTFR_Lelli2019.mrt`.
8. **Order corrected (2026-11-02 07:11 CST, JvH: "Proceed as recommended").** JvH asked whether patterns should wait for the data-validation work already under way. They should.
   - Only the P2/P3 criteria are frozen now (`docs/patterns/P2_P3_CRITERIA.md`, `data/frozen/patterns-p2-p3.json`).
   - The pattern pages are built after D-080 WP2 (the error budget for all six datasets) and WP3 (the independent audit). This replaces the order in item 7.
   - **Reason.** Pattern pages are only as credible as the data under them. Patterns are new scope, and the audit waits on WP2.

**Reason.**
- These are the most cited regularities in the field. An atlas of the acceleration discrepancy without them would be incomplete.
- They are historically associated with one account and are also addressed by others. Describing them by these rules keeps the Atlas neutral.
- Reproducing the published versions first is the strongest way to earn specialists' trust.

**Data seen.** None for the patterns. The SPARC selection reproduction (#105) was already published.

## D-086 — Notify a source's authors before a release flags their data

**Ruling (2026-11-02 08:29 CST, JvH).** "rule D-086 as proposed". **Proposed by** Claude (2026-11-02; `docs/plans/VALIDATION_COMPLETION_PLAN.md` §5). **Adopted.**

1. **Rule.** Before any release that publicly flags a source's data, the source's authors are sent a notice describing the flag. A flag here means a known issue, or an inconsistency recorded in a published test. JvH sends the notice from his own address, and the send date is recorded on the related issue and in the send list.
2. **Not a gate on replies.** The notice is required. A reply is not, and the release does not wait for one (D-004, amended). An unanswered question stays open on its issue, with its status stated.
3. **Before v0.2 this requires three notices:**
   - SPARC (Lelli; #8);
   - X-COP (Eckert and Ettori; #19);
   - the Baumgardt globular-cluster database (Pal 1, D-046).

   v0.1 flagged SPARC and X-COP without such a notice; this rule catches up, and says so.
4. **Courtesy notes and data requests** about shipped datasets (for example KiDS) remain recommended, not required. Requests for new datasets stay held under D-080.

**Reason.** Authors should hear about a public flag from the Atlas, not discover it.

**Data seen.** Not applicable.

## D-087 — One rule for `model_dependence` (issue #110)

**Ruling (2026-11-02 08:29 CST, JvH).** "rule #110 as (a)". **Proposed by** Claude (2026-11-02; `docs/plans/VALIDATION_COMPLETION_PLAN.md` §4). **Adopted.**

1. **The substitution rule.**
   - `observable_form` applies when a fitted functional form stands in for missing data at the compared quantity. Examples: an assumed gas profile where none was measured; a fitted dispersion profile used instead of binned data.
   - A form fitted to well-sampled data that only interpolates or extends it is `none`. Examples: Sérsic, Plummer or King light profiles; an exponential stellar extrapolation. The fit is stated in the baryon inventory or the uncertainty terms.
   - `total_mass_form` is unchanged.
2. **Application.** The rule applies through the v2 re-issues (D-083, D-084). Published v1 packages are not edited (D-031 item 2: a rule changed after results applies to later packages).
3. **Expected effect.**
   - Globular clusters move from all `observable_form` to `none`, except rows where a fitted profile substitutes for binned data.
   - SPARC v2 and the dwarfs already conform.
   - The lenses are checked in their v2.

**Reason.** It keeps the label informative and the same across datasets. The alternatives would have labelled nearly every row (any fit at all) or left four different usages in place.

**Data seen.** The `model_dependence` counts of the shipped packages (#110).

## D-088 — X-COP stellar profiles: admit the error, bound it, correct only from data that determine it

**Ruling (2026-11-02 20:09 CST, JvH).** "What would a top-notch scientist do?" Under the project instructions (rule 6), Claude makes the call, states why, and logs it. **Proposed and decided by** Claude, on JvH's delegation. **Adopted.**

**Finding.** Step A (`docs/sources/uncertainty-readings.md` §2.3, F1; issue #124):
- The released X-COP stellar-mass profiles are projected. Ghizzardi et al. 2021, §5.1, l. 715: "integrating within a projected radius".
- v1 treats them as spherical enclosed masses. **This is the Atlas's error.**
- 0.75 × the release at R500 reproduces the paper's Table 2 for 6 of 7 clusters.

**Rules.**
1. **Admit it publicly now.** v1 stays published unchanged (rule 4). Its dataset page and issue #124 state the error, what is certain, and what is not.
2. **Bound what is certain.** A projected enclosed mass is at least the spherical one, for any non-negative density. In X-COP v2, the measured-star term is carried as an **upper bound** on the spherical stellar term and marked as such. g_bar for those rows is shown as an upper bound on its stellar part, never as a corrected value.
3. **Correct only from data that determine it.**
   - The source states its conversion only at R500 (factor 0.75).
   - Its assumed galaxy profile describes satellites, but the release includes the central galaxy, which deprojects differently.
   - So no Atlas-computed deprojection is applied. An exploratory gNFW projection (0.51 to 0.75 from 0.05 R500 to R500, sensitive to an unstated line-of-sight limit) is recorded on #124 and used for nothing.
   - A full correction waits for spherical profiles, or for central galaxy and satellites given separately, from the authors.
4. **Re-test what depended on it.** The modelled-star test (D-023) used these profiles as truth, so it is re-run under a frozen X-COP v2 test, and the 0.145–1.38 R500 range is not carried over untested.
5. **Tell the authors (D-086).** A short note goes to D. Eckert and S. Ghizzardi. It states the finding and the Atlas's handling, and asks for spherical or split profiles. JvH sends it; no reply is a gate.

**Reason.**
- A known error must be stated as soon as it is known.
- An upper bound is exact and needs no assumption.
- A correction from an assumed profile that does not fit the central galaxy would replace one error with another, larger one in exactly the cluster centres where stars dominate g_bar (median 65 % inside 100 kpc).

**Alternatives rejected.**
- **Waiting for the authors before saying anything:** it hides a known error.
- **Applying the gNFW deprojection at all radii:** not determined by the source, and wrong for the central galaxy.
- **Applying 0.75 at all radii:** sourced at R500 only.

**Data seen.**
- The released stellar, gas and hydrostatic profiles of all 12 clusters, and the v1 tables.
- Ghizzardi et al. 2021, Table 2.
- Read during step A, before any v2 test exists.

## D-089 — X-COP v2 is built from Eckert et al. 2022

**Ruling (2026-11-03 11:16 CST, JvH).** "rule D-089". **Proposed by** Claude (2026-11-03), after the X-COP team replied. **Adopted.**

**Context.**
- **Eckert (2026-11-03):** the 2019 results "are ill-suited for the study of the radial acceleration relation, as they do not include estimates of stellar masses, that dominate the gravitational field in the central regions". He pointed to Eckert et al. 2022 (A&A 662, A123), whose masses he calls the "(final) updated masses", and shared two folders:
  - the 2022 results for the five clusters with a complete baryon budget (hot gas, central galaxy and satellites), including g_obs and g_bar;
  - individual mass reconstructions for all clusters.
- **Ettori (2026-11-03):** the 2019 work "was specifically focused on the external regions (up to R200)", and the core treatment "has been well refined in the 2022 papers".

**Rules.**
1. **X-COP v2 is built from the 2022 analysis**, not from the 2019 archive.
   - The five clusters with a complete baryon budget are the main set.
   - The other clusters' mass reconstructions are included only where their baryons are stated by the source, and are labelled as such.
   - Exactly which rows qualify is fixed in the frozen test.
2. **Read and freeze first (rule 5).** Before any file from the shared folders is opened, Claude:
   - reads Eckert et al. 2022 at source (arXiv LaTeX);
   - writes the X-COP v2 reproduction test, the substitution for D-087 `model_dependence`, and the uncertainty terms;
   - freezes all of these by hash with JvH's approval.

   The step A reading of the 2019 sources (§2 of `uncertainty-readings.md`) stays on record. A second reading for the 2022 paper is added.
3. **Provenance.**
   - The files are recorded with URL, retrieval date and SHA-256, as for every source.
   - Their licence is asked of the authors. Until it is answered, values are linked, not redistributed (D-004).
4. **v1 stays published unchanged**, with the D-088 correction note. v2 supersedes it on the site when its test is run, pass or fail.
5. **This supersedes D-088 item 3's wait for spherical profiles.** The 2022 data include a measured central-galaxy and satellite stellar component, so the correction comes from the source. The upper-bound treatment is no longer needed in v2.
6. **No new-dataset freeze issue (D-080).** This is a re-issue of a shipped dataset, from the same team, at their recommendation.

**Reason.** The authors identify the 2022 analysis as the one built for this comparison and as their final masses. It fixes F1 with measured data instead of a bound, and it adds local, non-parametric masses.

**Data seen.** The two emails only. No file from the shared folders has been opened.

## D-090 — X-COP v2 and the frozen audit

**Ruling (2026-11-03 14:38 CST; delegated: JvH asked "for the ruling, what would a great scientist do that is also looking to create a compelling and useful website").** Claude's call: rules 1–4 as proposed; rule 5 changed from the proposal, as below. **Proposed by** Claude (2026-11-03), after JvH asked whether the X-COP v2 approach had been checked holistically.

**Context.**
- D-083 item 3 requires every v2 package to reproduce v1's g_obs and g_bar exactly, so that only uncertainty columns change. The stated reason is to keep the frozen audit (D-081, D-082), which samples v1 rows, valid for both versions.
- D-089 builds X-COP v2 from a different analysis (Eckert et al. 2022). Its values cannot equal v1's. D-089 did not say so.
- The audit plan v2 (`docs/audit/AUDIT_PLAN_v2.md` §2.1) samples 861 `aeg-d-xcop/v1` rows. Its seed is fixed: the beacon pulse exists, but has not been read. The plan says "Packages shipped later are not in this audit; they get their own."

**Proposed rules.**
1. **X-COP is the one exception to D-083 item 3**, under D-089. KiDS, dwarfs, globular clusters and lenses still must reproduce v1 exactly.
2. **The audit runs exactly as frozen.** Its X-COP stratum checks the v1 rows against their 2019 sources. Its result describes v1, which stays published, and the conversion pipeline. It says nothing about v2. The frozen plan is not edited.
3. **X-COP v2 gets its own audit.**
   - It uses the same method as plan v2: stratum size rule, two blind readers per row, adjudication at source, published pass or fail.
   - It is written and frozen by hash after X-COP v2 ships and before its seed exists. The seed is the first beacon pulse at least 24 hours after the merge that freezes it.
   - It runs with step G if v2 has shipped by then. Otherwise v0.2 states plainly that X-COP v2 is not yet audited, and the audit follows.
4. **The seven X-COP clusters without stellar data** (A85, A1644, A2255, A3158, A3266, RXC1825, ZW1215). This applies D-089 rule 1 ("only where their baryons are stated by the source"): their gas is stated by the source, their stars are not.
   - **Stage 1, in v2:** no measurement rows and no g_bar value. They are listed in the systems table and in the exclusions register (`data/registry/excluded.csv`), with the reason. Whether any observables rows are written is decided in the test's Part B. Their checks are published with v2's result.
   - **Stage 2, a later version, planned work, not an open end** (issue #129): they are added as rows with a bound on g_bar from gas alone (a bound below the source's central value, not a confidence limit), drawn as tracks. All of the following are required, as fixed in the frozen test (A3, A8):
     - a data standard version supports that bound (step B);
     - every site view draws it correctly, with arrows in the right direction for each view, and limit rows are excluded from averages, fits and pattern tests (step F);
     - A3's stage-2 condition (total mass and gas) and the stage-1 checks pass.
   - Expected in v0.2. v0.2 does not wait for it. If A3's condition fails, the seven stay unplotted until the authors answer, and any change is a new ruling.
5. **Publishing v2's rows waits for the authors' consent; building v2 does not.**
   - **The difference from v1.** v1 came from a public archive, and D-004 covers it. v2's files came by private share link in a reply to the Atlas, with no licence stated, and JvH has already asked the authors about citation and consent.
   - **Done now, in the open:** the frozen test, the conversion, and the reproduction result, pass or fail. The result gives check outcomes and ratios, not the rows. The archives are fetched at build time, verified by hash, and never committed, hosted or archived on Zenodo.
   - **Waits for the authors' answer:** v2's rows on the map, its dataset page and its download. When v2 is ready, the authors are offered a preview link before it goes live, together with the "v2 is up" note's questions.
   - **Until then,** v1 stays live with its D-088 correction note, and the dataset page says that v2 is built and awaiting the authors' confirmation.
   - **If there is no answer in 4 weeks** from the preview, JvH sends one follow-up. Any later choice, such as publishing under D-004, is a new ruling.

**Reason.**
- Editing a frozen audit plan after its seed is fixed would weaken the independence the freeze exists to protect, even with the pulse unread.
- The v1 audit still checks 861 published rows and the pipeline that made them.
- A separate frozen audit holds v2 to the same standard.
- Writing down the exception, the stage-2 plan and the serving rule closes three gaps that D-089 left implicit.
- **Rule 5.** Data shared privately for this use deserves the authors' explicit consent before it is republished. That matches what JvH already asked them. A preview lets the authors catch an error before the public does. And a v2 they have endorsed is worth more to readers, and makes a better case for the site, than one published on an inference about an unstated licence. The cost is time only: nothing in the build waits.

**Alternatives rejected.**
- **Re-point the X-COP stratum to v2 rows:** changes a frozen plan after its seed is fixed, and the v2 rows do not exist yet.
- **Drop X-COP from the audit:** leaves 861 published rows unchecked.
- **Freeze audit plan v3 with a new seed once v2 exists:** delays the whole audit for one dataset, and gains nothing over a separate X-COP v2 audit.
- **Rule 5 as proposed (publish the derived table under D-004 at once):** reads an unstated licence on privately shared files in the Atlas's favour, and risks the working relationship JvH is building with the authors.

**Data seen.** Eckert et al. 2022 (Papers I and II) and Ettori & Eckert 2022, read at source. From the shared archives: member names, sizes, dates, FITS column names and row counts only (test §1). No values.

## D-091 — X-COP v2 test part A: the frozen result stands; errors are recorded, not re-scored

**Ruling (2026-11-03 15:19 CST, JvH).** "proceed as reccomended". **Proposed by** Claude (2026-11-03), after JvH asked "I think we made a mistake. Can we unfreeze?". **Adopted.**

**Context.** The frozen test (#128, #131) was run on the shared archives (#132). A1, A2, A3's stage-2 condition, A4 and A8 stage 1 failed, and A6 was undetermined. An independent recomputation agreed on every outcome. Two kinds of mistake were found:
- **a factual error in the test:** "exactly 21 rows" per file (19–27 in fact) and "105 rows" (109);
- **design limits:** A3's coarse-grid rule fails the whole condition instead of setting coarse rows aside; A2 is all-or-nothing over five clusters; A6 assumed a smooth M_STAR.

**Rules.**
1. **No unfreezing.** The test is not edited and the result is not re-scored. The result is published as run.
2. **The factual error** is recorded as a dated erratum in the result file. A1's other parts passed, and the result says so.
3. **What decides what the Atlas shows** (for example, whether the seven A8 clusters are ever plotted) comes from a new test, frozen before use and built from the authors' answers to the six questions in the result. The answers are new information, so that test is clean.
4. **A post-data supplement** (part A under revised rules) is written only if JvH asks for it. If written, it is labelled "revised after seeing the data" and reported apart from the frozen result.
5. **The questions go to the authors now** rather than with the "v2 is up" note, because the next test depends on them. JvH sends.
6. **Unchanged:** v2 plots the source's own `gbar_gobs` values for the five clusters; their publication still waits for the authors' consent (D-090 rule 5).

**Reason.**
- Changing a frozen test after seeing its result would make every frozen test in the Atlas negotiable.
- The errors are useful and stay visible.
- The authors know how the files were built, which the test had to guess.

**Alternatives rejected.**
- **Edit the test and re-run:** a re-scored result after seeing the data.
- **Only a post-data supplement:** it would still guess at what the authors can state.

**Data seen.** The full test result and the independent recomputation.

## D-092 — X-COP v2: A644's points are shown, with a neutral note

**Ruling (2026-11-04 08:01 CST, JvH).** "show its 19 points with a neutral note while we wait for Eckert". **Proposed by** Claude (2026-11-03). **Adopted.**

**Context.** In the frozen X-COP v2 test (part A, #132), A644's released GBAR could not be rebuilt from the gas and stellar profiles in its shared Einasto file. The ratio runs from 1.32 at the innermost row to 0.96 at the outermost, in every variant. Its g_obs checks agree with the non-parametric masses as well as the other clusters' do. The question is with the authors (draft `03c`, question 1).

**Rules.**
1. **A644's 19 rows are plotted in v2** like the other four clusters, once v2 is published under D-090 rule 5.
2. **Every A644 row and its system page carry this note**, in the expert layer:
   > The source's g_bar for this cluster could not be rebuilt from the gas and stellar profiles shared with it (it differs by up to 32 % in the centre; test A2). The values shown are the source's own. The question is with the authors.

   In the plain layer:
   > The published pull from visible matter for this cluster doesn't match the separate files we were given. We show the published values and have asked the authors.
3. **A known-issue entry**, #136, records it and links the result. It is resolved by the authors' answer, and any change is a new version.
4. **Notice first (D-086).** The authors are told of the flag before the release that shows it. Question 1 of `03c` does that, so `03c` is sent before v2 goes public.

**Reason.**
- The values are the authors' own published numbers.
- An unreproduced construction is a reason to say so, not to hide the data.
- Holding them back would be a choice the data do not force.

**Alternative rejected.** **Hold the points back until Eckert answers:** it hides published data over an open question.

**Data seen.** The part A result and the independent recomputation.

## D-093 — Data standard 2.4.0, from step A

**Ruling (2026-11-04 09:17 CST, JvH).** "approve D-093 without the bound". **Proposed by** Claude (2026-11-04), at the end of step A of the validation plan. **Adopted with one change:** the bound on g_bar (proposed rule 3) is left out, on Claude's recommendation, because no dataset in v0.2 uses it. The text is `docs/data-standard.md` 2.4.0; it is frozen on merge.

**Context.** Step A read the uncertainty statements of all six shipped datasets at source, with two independent readers each, adjudicated at source:
- KiDS (`docs/sources/uncertainty-readings.md` §1);
- X-COP (§2, §3);
- dwarfs, globular clusters and lenses (`docs/sources/readings/step-a-2026-11-04/`).

The X-COP v2 test (D-089, D-090) added two needs.

**Proposed rules.** Everything is additive (§0), so this is a minor version. Packages stating 2.3.0 or earlier stay valid and are not edited.
1. **Confidence levels.** A level the source does not give is recorded as such, never read as 0.683 (X-COP 2022 files): `err_level_status` in measurements and observables. `err_level` refers to the measured quantity, and g_bar gets its own `g_bar_err_level` and status, because one row can carry two levels (dwarf σ limits at 90–95.5 % with 1σ g_bar errors).
2. **`g_bar_basis = bin_coordinate`**, with optional bin edges: g_bar that is the source's binning coordinate, with no point error by construction (KiDS).
3. **Not adopted: a bound on g_bar** (`g_bar_bound`, its basis, the status value `not_given_by_source`, and the rule keeping such rows unplotted).
   - Its only use is X-COP's seven clusters without stellar data (A8 stage 2, #129). Stage 2 is blocked by the frozen test's result (A3, A8).
   - It returns in a later standard version, if and when a dataset needs it, written against that dataset's real rows.
   - D-090 and #129 already require a standard version for stage 2, so nothing is lost.
4. **§7a additions.**
   - `in_error_columns`: a point-scale term the source states but leaves out of its released errors is recorded and shown beside the bars, never added in (KiDS K2, 0.1 dex).
   - `applies_to` may list several systems, for a term shared by a subset (MaNGA's one Υ_ref; one distance calibration for 21 dwarfs; one velocity pipeline).
   - `size_kind` gains `upper_bound` and `lower_bound`, for sizes stated as "up to" or as lower bounds (lens H0 shifts; NGC 6505's measurement-only errors).
   - `size_column` may name a measurements column, for sizes that vary by radius.
5. **`x_value_change_ruling`:** a ruled exception to §10 item 13 (X-COP v2, D-090 rule 1). It generalises D-090's "one exception" into a mechanism. Each use still needs its own ruling, and the validator accepts only a decision that has been ruled.
6. **§2a rule 7:** a radius that is both the coordinate and an input has its error carried by the side whose value changes, from the formula, not "at fixed radius" by convention (lenses, step A finding F1). It applies only to packages issued under 2.4.0. It states how §2a rule 2's "the axes it moves" is found for this case, so it is a clarification, not a new requirement on earlier packages; that is why the version is minor.

**What step A found that needs no standard change,** because §2a rule 5 and §7a already cover it:
- **Distance acts through the formulas, not "on both axes".** For dwarfs, globular clusters (calibration part) and lenses, distance moves g_obs ∝ 1/D and leaves the stellar g_bar nearly unchanged, because luminosity ∝ D² cancels the radius². For globular clusters, a reddening error moves both axes. Each cause is its own uncertainty-terms row with its own registry formula.
- **The other findings** are per-dataset matters for the frozen v2 tests (step D), each with a known-issue entry where v1 is affected:
  - the lens θ_E error on the wrong axis;
  - D-064 item 4's statement about cosmology, contradicted by the sources (needs its own ruling);
  - plotted systems or bins that their sources describe as out of equilibrium or set aside (dwarfs F3, globular clusters F3);
  - Phoenix II's membership choice;
  - errors v1 omits.

**Reason.** These are the smallest additions that let every v2 package say what its sources say, without inventing a size or hiding a term.

**A reader that ignores the new columns would misread `g_bar`** on bin-coordinate rows. So no 2.4.0 package with such rows ships until the site handles them.

**Working rules proposed alongside** (Claude, 2026-11-04; not yet ruled, JvH to confirm):
- **Build for what ships.** A standard rule, site feature or check is added only when a dataset in the next release uses it.
- **Review in proportion.** One independent review per frozen document. A second only if the first finds must-fix errors, and then stop.

**Reviewed** independently before ruling (`docs/sources/readings/step-a-2026-11-04/standard-review-1.md` and `standard-review-2.md`; revision 3 answers the second).

**Alternatives rejected.**
- **Changing `limit` to cover g_bar:** a major change, and it would break validation rule 5 for every package.
- **Folding the stated-but-unreleased terms into the error bars:** it invents a combination the source does not state.

**Data seen.** All step A readings and adjudications. No v2 value has been computed for any dataset.

## D-094 — Lens distances: correcting D-064 item 4

**Ruling (2026-11-04 09:17 CST, JvH).** "correct D-064". **Proposed by** Claude (2026-11-04), from step A (`docs/sources/readings/step-a-2026-11-04/lenses-adjudication.md` F1 and F2; known issue #139). **Adopted.**

**Context.** D-064 item 4 says that, for strong lenses, the g_obs/g_bar ratio "does not depend on [the source's cosmology] to first order, because both masses scale with the same distances". Step A found this wrong. Both readers found it, independently, and it was checked at source:
- **The algebra.** Inside the Einstein radius, g_obs = G M_E/R_E² = π G Σ_cr ∝ 1/D. The stellar g_bar ∝ D_L²/D_A² is nearly independent of distance. So g_obs/g_bar ∝ 1/D.
- **The sources say the same.** Newman et al. 2017 write "The lensing M/L is proportional to distance". SLC15, Collier et al. 2018 and Smith et al. 2020 give 3.5–5 % shifts in the mass ratio with H0. SLC15 gives up to 5 % for 500 km/s peculiar velocities.

**Rules.**
1. **D-064 item 4 is replaced by this text:** "R_E in kpc and M_E use the source's own cosmology, registered where it enters (D-029). The ratio depends on distance at first order, g_obs/g_bar ∝ 1/D, because g_obs = π G Σ_cr and the stellar g_bar is nearly distance-free." D-064's other items stand.
2. **In v2, distance is an uncertainty term on g_obs.** It covers H0, peculiar velocity and the redshift frame.
   - Scale: dataset per source for H0; system for peculiar velocity.
   - Its effect is computed from the registry formula (§2a rule 5).
   - Sizes are those the sources state, with `size_kind` as stated: 3.5–5 % for H0; up to 5 % for 500 km/s; NGC 6505 z = 0.041 ± 0.001 against 0.04243.
3. **The same treatment as the dwarfs and globular clusters,** whose distance term acts the same way: one rule for all three.
4. **The registry entry `a6s_source_cosmology`** is corrected in v2 to give that effect. v1 and its registry entry stay as published, with this decision and #139 linked.

**Reason.** A ruled statement that the sources and the algebra contradict is corrected openly, not quietly in a package.

**Data seen.** The step A readings and adjudication. No v2 value has been computed.

## D-095 — Data standard 2.5.0: a quantity for accelerations released by the source

**Ruling (2026-11-04, JvH).** "rulings 1, 2, D-096 and the D-025 threshold as recommended". **Proposed by** Claude (2026-11-04), while writing the KiDS-1000 v2 test (step D). **Adopted unchanged.**

**Context.**
- Every v2 package lists, in its observables table, the published values its g_obs and g_bar come from (D-029). Their quantities come from the closed list in §4a.
- **Two v0.2 sources release the accelerations themselves:**
  - KiDS-1000 releases g_bar per bin, computed from each lens's stellar and cold-gas mass and binned (Brouwer et al. 2021 §2.1, §4.3).
  - X-COP 2022 releases GOBS and GBAR per radius (Eckert et al. 2022; `gbar_gobs_<C>.fits`).
- No §4a quantity holds a released acceleration. 2.4.0 missed this: step A read uncertainties, not observables.

**Proposed rule.**
- Add one quantity to §4a, allowed on both sides: `acceleration_released`. It is an acceleration computed and released by the source, unit m s⁻².
- What it includes, and how the source computed it, are named in `source_ref` and in the row's `steps`, from the existing ladders.
- This is a minor version (2.5.0): a new closed-list value. Packages stating 2.4.0 or earlier stay valid.

**Reason.**
- It is the smallest addition that lets both datasets record what the source actually released, instead of an invented intermediate quantity.
- It meets "build for what ships": both datasets are in v0.2.

**Alternatives rejected.**
- **Back-computing masses (g r²/G) and recording them as `mass_star` or `mass_hse`:** the Atlas would be inventing an observable the source did not release.
- **Leaving these observables out:** it breaks D-029's requirement that every input be recorded.

**Data seen.** The v1 KiDS package and the X-COP v2 test. No v2 value has been computed.

## D-096 — Defer to the source's stated choices

**Ruling (2026-11-04, JvH).** "rulings 1, 2, D-096 and the D-025 threshold as recommended". **Proposed by** Claude (2026-11-04). **Adopted unchanged.**

**Context.** Step A found three places where v1 overrode its source's own judgment without meaning to:
- **Phoenix II** (#141): v1 uses the all-members σ, 9.5 km/s. Fritz et al. 2019 mark the certain-members value, 11.0 km/s, as preferred.
- **M54:** v1 uses dispersion bins beyond 200″, which Baumgardt 2017 excluded as contaminated by Sagittarius stars.
- **NGC 2298 and Pal 5:** v1 uses the outermost bins, which Baumgardt & Hilker 2018 dropped from their fits (#140).

Fixing only the cases found would itself be a selection.

**Rules.**
1. **Preferred values.** Where a source marks one of several values as preferred, that value is the default; the others are alternatives (`role = alternative`).
2. **Excluded data.** Where a source excludes data points from its own analysis of the quantity the Atlas uses, the Atlas excludes them too and says so in the row's `notes`. If a value then fails an existing rule (for example D-036's 80 % coverage), that rule applies as usual.
3. **Fiducial baselines.** Where a source names one baryon estimate as its fiducial and releases others, the fiducial is the default and the others are unplotted alternatives. First application: the KiDS-1000 hot-gas variant, which the source calls "only a rough order of magnitude estimate" against its stars-plus-cold-gas "fiducial estimate". It stays in the tables and downloads and is explained on the dataset page.
4. **Applied to every row.** Each v2 test's second readers record, for every source used, whether it marks a preferred value or excludes data. The test result states how many rows change because of this ruling.
5. **Value changes.** A v2 whose values change under this ruling sets `x_value_change_ruling = D-096` (standard 2.4.0 §9). Its test reproduces the source under this rule instead of v1. v1 stays published unchanged. The frozen audit samples v1 rows and stays valid for v1.

**Reason.** The authors know their data best. The Atlas's job is to carry their stated choices faithfully and apply one rule to everyone. "Where authors state a choice, we follow it" is also simple to explain to readers.

**Alternatives rejected.**
- **Patching only the three cases found:** a selection effect.
- **Keeping v1's values and adding the authors' choices as alternatives:** it knowingly leaves the source's stated choice unused as the default.

**Data seen.** The step A readings and adjudications. No v2 value has been computed.

## D-097 — Out-of-equilibrium systems: when D-025 applies

**Ruling (2026-11-04, JvH).** "rulings 1, 2, D-096 and the D-025 threshold as recommended". **Proposed by** Claude (2026-11-04). **Adopted unchanged.**

**Context.** D-025 sends systems "the source itself describes as tidally disturbed or out of equilibrium" to the exclusion register. v1 plots And XXVII and Antlia 2, whose own papers say this (#140). Many papers on faint systems mention tides in passing, so the rule needs a written test, or it will either miss real cases or empty the dataset.

**Rules.**
1. **Excluded** (recorded, not plotted, in the exclusion register with the quotation): the system's own dispersion or structure source states as a finding or conclusion that the system is out of equilibrium, unbound or being tidally disrupted. Examples: And XXVII, "unlikely to be in virial equilibrium, if it remains bound at all" (Collins et al. 2013); Antlia 2, kinematics that "support a tidal disruption scenario" (Ji et al. 2021).
2. **Plotted, with the quotation in `notes`:** the source raises the possibility only ("could", "may", "might"). Examples: NGC 2298 and Pal 5, "could be due to the ongoing tidal disruption" (Baumgardt & Hilker 2018). Their excluded bins follow D-096 rule 2.
3. **Only the system's own sources count:** its dispersion, structure and distance originals. A remark in an unrelated paper (for example Boötes III's "tidally extended" in a gas table) does not.
4. **Applied to every dwarf and globular cluster** by the v2 second readers, with each quotation and its classification recorded.
5. **Excluded systems stay visible** on their own pages, with the quotation and the reason. This changes whether a system is plotted, not any value.

**Reason.** It applies D-025 as written, with a test two readers can apply the same way.

**Data seen.** The step A readings and adjudications. No v2 value has been computed.

## D-098 — Clarifying D-096 and D-097: same data points, three classes

**Ruling (2026-11-04, JvH).** "D-098 as recommended". **Proposed by** Claude (2026-11-04), from the independent reviews of the draft dwarf and globular-cluster v2 tests (`docs/sources/readings/step-d-2026-11-04/dwarfs-review-1.md`, `gc-review-1.md`), and rechecked at JvH's request before the ruling. **Adopted unchanged.**

**Context.**
- **D-096's context is wrong for NGC 2298 and Pal 5. Claude's error.** It says v1 uses the outermost bins that Baumgardt & Hilker 2018 dropped. It does not. v1 uses the line-of-sight bins of the current Baumgardt database (`veldis.html`): NGC 2298 at 23.12″ and 101.86″, Pal 5 at 129.05″ and 341.56″. These are not BH18's bins. BH18 dropped its outermost points because the profiles "increase towards the outer parts" (arXiv 1804.08359v2, l. 226). In the bins v1 uses, σ falls outward: 3.52 to 2.92 km/s (NGC 2298) and 1.30 to 1.12 km/s (Pal 5).
- **D-097's example for these clusters misreads the sentence's hedge.** BH18 (l. 226–227) writes that the rise "could be due to the ongoing tidal disruption of these clusters", citing Odenkirchen et al. 2002 and Balbinot et al. 2011. "Could" hedges only the link to the profile. The disruption itself is stated as fact.
- **Phoenix II raises no conflict between rulings.** The dwarf review asked whether D-038 overrides D-096 rule 1. v1's σ coding recorded the certain-members value as "subset (D-038 2B)" and so took 9.5 km/s. But 2B covers multi-population fits ("Splitting into components adds a model choice"), and no part of D-038 chooses between membership samples: 1A is about whether the stars reach beyond the half-light radius. v1's coding read 2B more widely than it was ruled.

**Rules.**
1. **D-096 rule 2 (excluded data) applies only to the same data points.** It changes a value only where the Atlas computes from the data points the source excluded.
   - M54 qualifies: the Atlas applies the same 200″ radius cut as Baumgardt 2017.
   - NGC 2298 and Pal 5 do not: the Atlas uses different bins, and the rise that justified the source's exclusion is absent from them.
   - D-096's context bullet on NGC 2298 and Pal 5 is replaced by this rule's context.
2. **D-097 uses three classes, decided by what the source says:**
   - **Finding:** the source states, in its own words or by citing others, that the system *is* out of equilibrium, unbound or being tidally disrupted. The system is excluded under D-097 rule 1.
   - **Possibility:** that state itself is hedged ("may be disrupting"). The system stays plotted under D-097 rule 2.
   - **Neither:** tidal tails, mass loss or tidal extension mentioned on their own. These do not say whether the measured inner motions are in balance. Nothing is recorded beyond the reader's note.
3. **Sources that count for D-097** are the system's dispersion source as used (for pooled data, the re-analysis papers behind it), its structure original and its distance original. This refines D-097 rule 3.
4. **NGC 2298 and Pal 5 are findings.** They are excluded from the plotted set and stay visible on their own pages, with BH18's quotation. D-097's example for them is replaced by this rule.
5. **Phoenix II follows D-096 rule 1.** The source's preferred certain-members value (11.0 km/s, Fritz et al. 2019) becomes the default, and 9.5 km/s becomes an alternative. The second reader still checks D-038 1A for the certain-members sample. No precedence rule is added.

**Reason.**
- Rules 1 and 4 correct two statements in ruled decisions that the sources contradict, openly and before any v2 value exists.
- The "neither" class keeps D-025 from emptying the globular-cluster set: every cluster loses stars, and tidal tails alone say nothing about the inner kinematics.
- D-025's test is what the source *describes*. That BH18 still fitted these clusters does not change what it describes. Pal 5's dispersion of about 1 km/s, from about 20 stars per bin, is also where an equilibrium estimate is weakest.

**Alternatives rejected.**
- **Keeping NGC 2298 and Pal 5 plotted as possibilities:** this reads "could" as hedging the disruption, which the sentence does not support.
- **A general precedence rule between D-038 and D-096:** no case needs it.
- **Dropping the outermost v1 bin of each cluster:** these are not the points the source dropped, and each cluster would be left with one bin, too few to convert.

**Data seen.** The step A readings and adjudications, the two step D reviews, the BH18 text, and the v1 input bins for NGC 2298, Pal 5 and M54 in `veldis.html` (already public in v1). No v2 value has been computed. What the exclusions do to any plot was not looked at.

## D-099 — Four clarifications before the dwarf and globular-cluster v2 tests are frozen

**Ruling (2026-11-04, JvH).** "D-099 as recommended". **Proposed by** Claude (2026-11-04), from the second independent reviews of the two draft tests (`docs/sources/readings/step-d-2026-11-04/dwarfs-review-2.md`, `gc-review-2.md`). **Adopted unchanged.**

**Rules.**
1. **Extension columns: data standard 2.5.1 (patch).**
   - **The conflict:** §12 said the core site and sliders "never depend on" extension columns. But §7a (2.4.0) lets a `size_column` name a measurements column, and v1 slider formulas already read extension columns (for example `x_gc_baumgardt_ml_v_salpeter`).
   - **The fix:** §12 now states two exceptions. An extension column may hold a size named by a §7a `size_column`, or a value a registry formula reads.
   - This is wording only. No package changes meaning.
2. **Which distance source counts for D-097 (refines D-098 rule 3).** It is the source the Atlas takes the value from:
   - Harris (2010) for globular clusters, not the papers behind the compilation;
   - the distance original for dwarfs.

   For dispersions taken from a re-analysis (Geha et al. 2026), the re-analysis is the dispersion source that counts.
3. **Harris's dynamical-parallax calibrators do not trigger D-036 #6.**
   - Harris's M_V(HB) calibration uses, among its anchors, distances from "dynamical parallax from combined solutions to radial velocity and proper motion dispersions" (Harris 2010, arXiv 1012.3224, l. 125–127).
   - Each cluster's distance comes from the calibration as a whole, not from its own kinematics. So D-036 #6 ("no input … derived from the system's own kinematics") is not triggered.
   - The clusters that served as anchors get a note on their rows quoting that line.
4. **D-097's classes, made mechanical (refines D-098 rule 2):**
   - **Possibility:** the state is hedged with "may", "might", "could", "possibly" or "perhaps".
   - **Finding:** any other statement or conclusion that the system is out of equilibrium, unbound, being tidally disrupted, or tidally disturbed (D-025's word). It includes "likely", "unlikely to be", "suggest", "support" and "consistent with". This matches D-097's examples, "unlikely to be in virial equilibrium" and "support a tidal disruption scenario".
   - **Neither:** tidal tails, stripping, extension or mass loss mentioned on their own.
   - **Several statements:** any finding in any source that counts makes the system a finding.
   - **Known findings by ruling:** And XXVII, Antlia 2, NGC 2298 and Pal 5. The second reading confirms each at source. Any disagreement comes to JvH before the first conversion run.

**Reason.**
- Each rule makes a frozen test mechanically decidable, without changing what any earlier ruling intended.
- Rule 1 brings the standard's text into line with what packages already do.
- Rule 2 keeps the reading proportionate: statements about equilibrium appear in kinematic and structure papers, not in the photometry behind a distance compilation.

**Alternatives rejected.**
- **Rule 1:** new core size columns, a breaking change for a problem of wording.
- **Rule 2:** reading the roughly 150 papers behind Harris (2010).
- **Rule 3:** treating every Harris distance as kinematic, which would remove the whole globular-cluster set on a calibration detail.
- **Rule 4:** a lexical test on "could, may, might" alone, which leaves common wording unclassed.

**Data seen.** The two second reviews, Harris (2010) l. 68–72 and 123–128, and the texts cited in D-098. No v2 value has been computed.

## D-100 — D-097 classes: closed list of states, more hedges, statements about the system itself

**Ruling (2026-11-04 18:08 MDT, JvH).** "D-100 as recommended". **Proposed by** Claude (2026-11-04), from the two independent dwarf v2 second readings (`data/packages/aeg-d-dwarfs/v2/reading/reader-A.csv`, `reader-B.csv`). **Adopted unchanged.**

**Context.**
- Read literally, D-099 rule 4 classes 16 dwarfs as findings (reader A) or 12 (reader B), against the 2 named when it was ruled. The readers agree on 12.
- Most of the extra cases come from two gaps in the rule, not from strong statements:
  - **Unlisted hedges.** Rule 4 names five possibility words. "Hints of", "tentative signs of" and "potentially disrupting" therefore fall through to "finding", which is the opposite of what they mean.
  - **Unnamed states.** "Tidal interaction", "altered by tides" and "elongated owing to tides" describe tidal effects on the outskirts, like the tails and stripping that D-099 already classes as "neither". They do not say the system is out of equilibrium.
- A third gap: one source makes a statement about a class of galaxies ("most of these galaxies are in process of disruption"), not about the system itself.

**Rules (refining D-099 rule 4).**
1. **The states form a closed list:** out of equilibrium (or in disequilibrium), unbound, being tidally disrupted, tidally disturbed. These are "neither" when mentioned on their own: tidal interaction; being affected, influenced or altered by tides; distortion; elongation; S-shapes; stripping; tails; mass loss.
2. **Possibility hedges** are "may", "might", "could", "possibly", "perhaps", "potentially", "tentative", "hints" and "possible". "Likely", "probably", "suggest", "support", "favour", "appears" and "evidence for" remain finding wording, as D-099 intended.
3. **A statement counts only if it is about the system itself,** not about a class the system belongs to.

**Result for the dwarfs, each statement re-read at source:**
- **Findings (8):**
  - And XXVII and Antlia II (by ruling);
  - Boötes III: "Tidally Disrupting… Galaxy" (Li 2026, title);
  - Boötes I: "suggest that … is experiencing tidal disruption" (Sandford 2026);
  - Hercules: "likely … currently undergoing tidal disruption" (Ou 2024, abstract);
  - Ursa Major II: "probably … undergoing severe tidal disruption", citing Muñoz 2010 (Muñoz 2018);
  - Willman 1: "unlikely … currently in dynamical equilibrium" (Willman 2006), and "the evidence for tidal disruption outweighs the evidence against it" (Chiu 2026);
  - And XXI: "it appears that this system is not in equilibrium" (Collins 2021, figure caption).
- **Possibilities added (2):**
  - Draco II: "potentially disrupting" (Longeard 2018);
  - Eridanus IV: "tentative signs of tidal disruption" (Casey 2025).
- **"Neither":** And XV, And XVIII, And XIX, And XXV, Coma Berenices and Ursa Major I. Their statements are about tidal interaction, alteration or elongation only.

The resolved dwarf reading records each class with its quotation and location. The globular-cluster reading is rechecked under these rules before it is frozen.

**Reason.**
- D-099's own examples show its intent: confident conclusions are findings, and tentative ones are possibilities.
- Excluding a system because a paper saw "tentative signs" or "hints" would invert that.
- Every case is decided by its words, written out above.

**Alternatives rejected.**
- **Applying D-099 rule 4 literally (16 findings):** it rests on a drafting gap.
- **Ruling system by system:** that would invite choice by outcome.

**Data seen.** The two readings and the quotations above. No v2 value has been computed. Not fully blind: v1's values are public on the site. Neither JvH nor Claude looked at where any of these systems sit before the ruling.

## D-101 — Fornax structure fit and Hercules dispersion in dwarfs v2

**Ruling (2026-11-04 18:09 MDT, JvH).** "Fornax and Hercules as recommended". **Proposed by** Claude (2026-11-04), from the dwarf v2 second readings (reader A). **Adopted unchanged.**

**Rules.**
1. **Fornax: the Sérsic fit, under D-096 rule 1.**
   - Wang et al. 2019 (arXiv 1809.07801v1, `Fornax_main.tex` l. 333) "found that Sersic model gives the best fit to the data while other models seem to fail to capture the complex light profile shape of Fornax."
   - A stated best fit is the source's preference. So the Sérsic 2D half-light radius, 20.1′ (l. 106; no printed error), becomes the default, and the exponential 19.8′ becomes an alternative.
   - v1 treated the paper as adopting no fit and took the first fit in D-052 item 1's fixed order. That order still applies where a paper states no preference.
2. **Hercules: no change.**
   - Ou et al. 2024 quote 1.9 km/s in their abstract, from a fit that includes a velocity gradient. v1 uses 1.8 km/s, without the gradient, under the D-038 addendum.
   - The paper marks neither as preferred, so D-096 rule 1 does not apply.

**Reason.** Rule 1 applies D-096 rule 1 as written: a stated best fit is the source's own choice. In rule 2 the source states no preference, so the existing selection rule stands.

**Data seen.** The two readings and the quoted lines. No v2 value has been computed.

## D-102 — Tollerud 2012 velocity windows; Tucana V

**Ruling (2026-11-04 21:00 MDT, JvH).** "Tollerud (b)+(c), Tucana V as recommended". **Proposed by** Claude (2026-11-04), from the resolution of the dwarf v2 second readings (`data/packages/aeg-d-dwarfs/v2/reading/resolutions.md`). **Adopted unchanged.**

**Rules.**
1. **Tollerud 2012's velocity windows are not applied.**
   - The Atlas computes D-051 light coverage for ten Andromeda dwarfs from Tollerud's member table (mask and membership probability ≥ 0.1). Tollerud also rejects stars outside per-dwarf velocity windows.
   - Those windows are drawn in figures and never printed as numbers, so D-096 rule 2 cannot be applied. The Atlas does not read cut-offs off a figure, because that would create numbers the source never published.
   - The member set stays as it is. Known issue #156 is shown on the nine systems with rows.
   - A query for the limits goes to the authors. It is not a release gate. If they supply the limits, a later version applies them.
2. **Tucana V stays a possibility.** Hansen 2024 reports Conn 2018's view that Tucana V "is either an unbound part of the halo of the Small Magellanic Cloud (SMC) or a tidally disrupted star cluster", and disputes it in the next sentence ("On the other hand…"). A view the source reports and then disputes is not the source's statement of the system's state.
3. **Readings confirmed:**
   - "cannot rule out" is a possibility hedge;
   - Leo I and And XIX are possibilities, from their hedged lines.

**Reason.** The provenance rule (nothing invented) outranks reconstructing a cut the source never published. Rule 2 applies D-100's wording to what the source itself states.

**Alternatives rejected.**
- **Rule 1:** estimating the windows from the figures with two readers.
- **Rule 2:** counting a reported and disputed view as a finding.

**Data seen.** The readings and the quoted lines. No v2 value has been computed.

## D-103 — KiDS-bright points beyond the isolation limit

**Ruling (2026-11-05 07:05 MDT, JvH).** "D-103 (A)". **Proposed by** Claude (2026-11-05), from the KiDS v2 second reading (item 11 of the frozen test). The quotes were checked at source (`RAR_paper_Brouwer_4.tex`, SHA-256 `45aa25ab…4b19`). **Adopted unchanged.**

**Context.** Brouwer et al. 2021 leave the KiDS-bright points beyond their isolation limit out of every model comparison they draw conclusions from:
- "by only using the seven data points within the isolation criterion limit" (l. 508);
- "Here we have removed all data points beyond the KiDS isolation limit" (l. 821);
- "we can only use the ESD profile of isolated KiDS-bright lenses within R < 0.3 h70⁻¹ Mpc … g_gal > 7.56×10⁻¹⁴ m s⁻²" (l. 748).

The reason they give: photometric-redshift errors admit non-isolated lenses, which raise the measured profile by about 30 % beyond 0.3 h70⁻¹ Mpc (l. 748). The excluded points are the same released bins the Atlas uses, KiDS-bright rows 1–8, so D-098 rule 1 is met. The paper still draws them, in a shaded region (Fig. 5 caption, l. 525). GAMA is "still reliable" there (l. 489).

The frozen KiDS v2 test (item 11) makes any such finding a fail of that item. The test is then revised by ruling.

**Rules.**
1. **D-096 rule 2 applies.** KiDS-bright rows 1–8 stay in the tables and downloads, recorded and not plotted, with the source's quotes and reason in `notes`. No value changes. GAMA rows and KiDS-bright rows 9–15 are unaffected.
2. **The KiDS v2 test is re-issued as a new frozen file** (`REPRODUCTION_REV3.md`) that requires this. It gets one independent review and is frozen before the first conversion. The first frozen test stays as it is, and the v2 result reports its item 11 as failed for this reason.
3. **Known issue:** the paper gives the limit as both 3 h70⁻¹ Mpc (l. 508 "R < 3"; l. 821 "R>3") and 0.3 h70⁻¹ Mpc (l. 483 and 489 "R > 0.3"; l. 748 "R < 0.3"). The acceleration threshold and "seven data points" are unambiguous. (Corrected before merge: the first draft of this rule reversed the inequality for l. 821, 483 and 489; found in the review of `REPRODUCTION_REV3.md`.)

**Reason.** D-096 follows the authors' own judgement about their data. They excluded these points from every conclusion, for a stated measurement reason that affects g_obs directly. Shading them on a plot is a warning, not an endorsement.

**Alternatives rejected.** Keeping the points plotted with a flag, because the source still draws them.

**Data seen.** The KiDS second reading and the quoted lines. No KiDS v2 value has been computed.

## D-104 — Strong lenses v2: H0 sizes, central black holes, missing light profiles

**Ruling (2026-11-05 07:05 MDT, JvH).** "D-104 as recommended". **Proposed by** Claude (2026-11-05), from the independent review of the draft lens v2 test (`docs/sources/readings/step-d-2026-11-05/lenses-review-1.md`). **Adopted unchanged.**

**Rules.**
1. **The H0 sizes (clarifies D-094 rule 2).**
   - The 3.5–5 % figures D-094 cites are shifts in α = (M_Ein − M_DM)/(Υ_ref L_Ein) (R29 l. 206, R32 l. 288, R25 l. 613). That quantity subtracts a modelled mass, so it is not the g_obs change.
   - The H0 terms are therefore sized as H0 values (each source's value against the alternative it names, read at source or in the paper it cites), and the exact registry formula computes the effect.
   - The α percentages are kept in the term notes, labelled as α.
   - R26's "3–4 %", stated for the lensing mass-to-light ratio, is used directly.
2. **Central black holes.**
   - They are not added to g_bar. Every published size comes from a scaling with the lens's own velocity dispersion (R30 l. 778; R28 l. 693; R25), which D-036 #6 forbids as an input.
   - They are recorded in `x_baryon_inventory` as `stated_negligible` where the source says so (R25, R28, R30, R32), with the quotes, and as `not_addressed` elsewhere.
3. **Lenses with no printed light profile** (in practice the two MaNGA lenses).
   - The θ_E error is kept, but its effect on g_bar is not computed in v2, and the page says so.
   - Assuming a profile is rejected: R30 describes a "complex and varying isophotal structure".
   - A profile-free bracket of the exponent, [−2, 0], is recorded as a later option needing a ruling.

**Reason.**
- Rule 1 keeps an account-dependent subtraction out of the data.
- Rule 2 applies D-036 #6.
- Rule 3 adds no assumption.

**Data seen.** The review and the quoted lines. No lens v2 value has been computed.

## D-105 — X-COP v2 part B: four open items

**Ruling (2026-11-05 08:04 MDT, JvH).** "D-105 as recommended". **Proposed by** Claude (2026-11-05), from the draft part B test and its first independent review (`docs/sources/readings/step-d-2026-11-05/xcop-part-b-review-1.md`). **Adopted unchanged.**

**Context.** JvH confirmed (2026-11-05) that the X-COP archives cited in part A are the authors' public release. The consent gate (D-090 rule 5) is therefore a courtesy about publishing the Atlas's re-processed v2, not about keeping the data private.

**Rules.**
1. **O1:** the seven clusters without stellar data get no measurement or observables rows in v2. They have systems rows and exclusion-register entries, with part A's reason text.
2. **O2:** the `mass_model_choice` term is sized per cluster as the largest |ratio − 1| across all three of part A's published A7 mass pairs (non-parametric/Einasto, non-parametric/NFW, Einasto/NFW). It is the one `given` term whose size the Atlas computes, not reads; its note says so and cites E22 l. 373. The ratios are already public in part A's result, so the rule is not blind. It is the rule that keeps everything part A fixed, rather than a subset.
3. **O3:** the `xray_hse_bias` slider is kept, with v2 references read from Eckert et al. 2022 (l. 502, l. 539). The `icl_fraction` slider is dropped: the source gives no radial profile of intracluster light, so any formula on the total g_bar would assume one. Its "below 5 %" statement becomes an uncertainty term.
4. **O4:** the source's "[0.01–2] R500" counts as an exclusion under D-096 rule 2 only if it is stated with explicit exclusion wording. The expected outcome is no exclusion. A valid range stated later by the authors comes in under a new ruling.

**Reason.**
- Rules 1, 3 and 4 add no assumption and invent no number.
- Rule 2 carries part A's frozen definition of the term in full, rather than a favourable subset.

**Data seen.** Part A's published result (the A7 ratios and radial ranges) and the review. No v2 table has been computed for publication.

## D-106 — X-COP v2: publish now, then invite the authors' review; correction to D-105

**Ruling (2026-11-05 09:35 MDT, JvH).** "D106 as reccomended. I think I would like to publish the site and then forward them links to it for their review should they want to do it." **Proposed by** Claude (2026-11-05). Adopted with JvH's change: publish first, then invite review, instead of a two-week notice.

**Context.**
- **Correction to D-105.** D-105's context says the X-COP archives "are the authors' public release". That is wrong. Claude recorded it from a chat remark without checking it against D-090 and part A §1. The v2 files came by SWITCHdrive share links in D. Eckert's reply of 2026-11-03 ("You can find the results for these five clusters here, including directly the estimates of gobs and gbar"). v1 came from the public archive on the X-COP data page. D-105's rules are unaffected.
- **The rule being replaced.** D-090 rule 5 made publication of v2's rows wait for the authors' explicit consent: a preview first, and a follow-up after four weeks. That rule is courtesy, not a legal requirement.
  - Eckert sent the g_obs and g_bar files in answer to a request to include X-COP in an open atlas, which shows clear intent.
  - JvH's direct question of 2026-11-03 ("may we include values from them in our downloads, with that citation?") is still unanswered.

**Rules (replacing D-090 rule 5's waiting period).**
1. **X-COP v2 is published now:** the tables are committed, `x_publication = published`, and v1 is kept and marked superseded. It is cited as Eckert et al. 2022, with D-092's A644 note and the known issues (#136, #178, #179) in place. The archives themselves are still never committed or redistributed (D-004). Only the derived rows and the observables the Atlas records are published.
2. **The authors are told the same day.** JvH replies in the existing thread with:
   - links to the v2 dataset page and the part B result;
   - an invitation to review;
   - the `03c` questions.

   This replaces D-092 rule 4's "03c first" ordering with "03c with the link, the same day".
3. **Their wishes are followed.** A correction becomes a new version. A request to withdraw or change how the data are served is honoured at once, and logged.
4. **The X-COP v2 audit (D-090 rule 3)** is still written and frozen after publication, before its seed exists.

**Reason.** The author shared the files for this purpose. A live page is easier for the authors to review than a private build. Every check (part A, part B, both readings) is public. The remaining courtesy is to tell them at once and follow what they ask.

**Alternatives rejected.**
- **D-090 rule 5 as it stood** (a four-week wait for explicit consent).
- **A two-week notice before publishing**, as proposed.

**Data seen.** The email thread of 2026-11-02/03 and the part B result. No new data.

**Record (2026-11-27).** Rule 2's notice was not sent on 2026-11-05. JvH sent it on 2026-11-27 (18:19 UTC), in the existing thread, linking to `aeg-d-xcop/v3`. In the meantime the data were published in v0.2 and v0.3 without it. It asked about A644 (#136) and about citation (#19); see the comments on those issues. Rules 1, 3 and 4 are unchanged.

## D-107 — Audit v2 result: v0.2 ships with it; corrections by re-issue after v0.2

**Ruling (2026-11-05, JvH).**
- 13:34 MDT: "as reccomended", on Claude's two proposals.
- 13:40 MDT: "Ship v2, re-issue after", on Claude's correction to the first proposal.

**Proposed by** Claude (2026-11-05).

**Context.**
- The frozen audit (D-082) ran on 2026-11-05 and does not pass. Its result is in `docs/audit/AUDIT_RESULT.md` (#186):
  - zero material value discrepancies in 254 rows;
  - methods text incomplete for 210 rows (M1–M8);
  - provenance failures in 250 rows (P1–P4);
  - 4 must-fix neutrality findings (N1–N4) and about 120 should-fix.
- **Correction.** Claude first proposed patching citation and licence fields into the v2 `sources.json` files, with the fields required by a standard 2.6.0. That conflicts with three rules:
  - D-006 and data standard §0: a package is never edited, only re-issued.
  - Making a field required is a major change (3.0.0), not a minor one.
  - The audit plan's §2.10: confirmed errors are corrected by a new version.

  JvH ruled on the corrected options.

**Rules.**
1. **v0.2 ships with the audit result as observed.**
   - The result is linked from the Reproduction and About pages.
   - It is not re-scored.
2. **Before the v0.2 tag, the site text is fixed** (site text is not package data):
   - the must-fix neutrality findings N1–N4;
   - the methods page's missing steps M1–M8, written out on the methods page, including the constants and their source;
   - the should-fix findings, in batches, each resolved in `docs/audit/neutrality.md`.
3. **The v2 packages ship unchanged.** P1–P4 are recorded as known issues on the affected datasets.
4. **After v0.2:**
   - Data standard 3.0.0 makes `citation` and `licence` required on every `sources.json` entry. It also requires a hashed record for every document a locator names, and a table, page or column in every locator.
   - The affected packages are re-issued under 3.0.0, with their method files completed. Each re-issue is checked by its own frozen test.
   - Each confirmed error is entered in the public corrections log (audit plan §2.10).
5. **The provenance causes are checked across each whole package** (§2.10). This is labelled exploratory, and the counts are published with the re-issues.

**Reason.** Every sampled value is right, and the failures are in the records and the text around them. Fixing the text now and re-issuing the packages under a stricter standard follows the never-edit rule and the audit's own correction rule, and keeps v0.2 close.

**Alternatives rejected.**
- **Re-issuing all six packages before v0.2:** several days' delay for metadata alone.
- **Patching v2 in place:** this breaks D-006.

**Data seen.** The audit result (#186). No new data.

## D-108 — Taxonomy version 2: a release-gate item reworded (audit finding N3)

**Ruling (2026-11-05 14:08 MDT, JvH).** "N3 as recommended." **Proposed by** Claude (2026-11-05). **Adopted unchanged.**

**Context.**
- Both neutrality readers in the audit (D-082, #186) found that the Coverage page calls globular clusters and the Solar System "a control where Newtonian gravity on detected matter is expected to suffice". That labels a kind by an expected result, which the standards forbid. It would also contradict the data if the data showed otherwise.
- The text is in `docs/plans/TAXONOMY.md` §7 (D-028), frozen in `data/taxonomy.json`, and the Coverage page renders that file.
- No other wording in the taxonomy carries an expected result. Claude checked it for "expect", "control", "suffice", "explain", "dark", "halo", "missing", "evidence for" and "regime".

**Rules.**
1. **A new version, `docs/plans/TAXONOMY_v2.md`,** frozen on merge in `data/frozen/taxonomy-v2.json`. It is identical to version 1 except for that one item, which now reads: "the high-acceleration end of the range: the Solar System (as a limit) and globular clusters".
2. **The release gate is unchanged in effect.** The same systems qualify, and nothing about what is measured, plotted or required changes.
3. **The Coverage page renders version 2,** with a link to version 1.
4. **Version 1 and D-028's text stay as written.** The change is logged as deviation #22 in `docs/plans/DEVIATIONS.md`.

**Reason.** The item is placed by g_bar, the axis computed from detected matter, rather than by the result. This keeps the gate's purpose (coverage at the high-acceleration end) without prejudging what the data show.

**Alternatives rejected.**
- **Keeping the wording as the textbook expectation:** it is still a label that carries a result.
- **Overriding the text on the Coverage page only:** the page would no longer show the frozen file it claims to render.

**Data seen.** The audit result (#186). No new data.

## D-109 — Audit should-fix rulings: pull budget, "extra pull", equilibrium test, TeX in quotes

**Ruling (2026-11-05, JvH).** All four by choosing the recommended option. **Proposed by** Claude (2026-11-05), from the audit v2 neutrality findings (`docs/audit/neutrality.md`). **Adopted unchanged.**

**Rules.**
1. **Pull budget.**
   - The system-page chart stacks only detected components (stars, disc, bulge, cold gas, hot gas) and shows g_obs as points above them.
   - The stacked "extra pull" band (g_obs − g_bar) is removed. Nothing that was not detected is drawn as a component.
   - The lower panel's ratio is kept.
2. **"Extra pull" means the ratio everywhere.**
   - "Extra pull" (plain) and "acceleration discrepancy" (expert) mean g_obs / g_bar, as Methods and the vocabulary table already say.
   - The difference is always named "g_obs − g_bar".
   - The "Excess" lens is renamed "Ratio".
   - "How many times stronger" becomes "observed pull ÷ pull from detected matter (1 = equal; below 1 = less)", because some systems lie below 1.
3. **One equilibrium test for every equilibrium-based method.**
   - The D-097/D-099/D-100 written test (finding, possibility, neither; the closed list of states; statements about the system itself) is extended to hydrostatic X-ray masses and rotation curves. It is frozen before any further reading.
   - Two independent readers apply it to the X-COP sources after v0.2, then to the SPARC sources.
   - Until then, A2319 stays plotted, flagged with its source's statement quoted ("clear evidence of a breakdown of hydrostatic equilibrium", Ghirardini et al. 2018).
4. **TeX in quoted source text.**
   - Stored quotes stay exactly as read.
   - On display, common TeX is converted to readable text: Greek letters, sub- and superscripts, ±, ∼, and citation commands to "(citation)".
   - A "show as read" control shows the raw quote.
   - Frozen and page checks keep comparing the stored text.

**Context.**
- Both page readers found the stacked band and the mixed use of "extra pull".
- Reader 2 found the A2319 asymmetry.
- Raw TeX appears in quotes taken from arXiv sources.
- Separately, the lens z < 0.30 cut is already ruled (D-033 item 5, D-066). The finding there was that the page gives no reason, so the reason is now stated on the page.

**Reason.**
- Rules 1 and 2 keep labels and visuals from carrying a result or implying a component that was not detected.
- Rule 3 replaces a rule that covered only some methods with one written test, frozen before it is applied.
- Rule 4 makes quotes readable without changing what was read.

**Alternatives rejected.**
- For each item: keeping it as is.
- For the chart: restyling the band as a gap.
- For "extra pull": defining it as the difference.
- For A2319: excluding it alone now.
- For TeX: a maths-rendering library.

**Data seen.** The audit findings. No new data.

**Erratum (2026-11-05, Claude, recorded with the implementation).** Rule 3 attributes the A2319 quote to Ghirardini et al. 2018. The Atlas read that sentence in Eckert et al. 2022b (Paper II, A&A 666, A41; arXiv 2205.01123v1, `einasto.tex` l. 80), which cites Ghirardini et al. 2018 for it (`aeg-d-xcop/v2/reading/hse_statements.csv`, row 27). Ghirardini et al. 2018 itself has not been read. The site cites the place where the quote was read. The ruling is unchanged.

## D-110 — v1.0 narrowed; lighter process; early informal expert feedback

**Ruling (2026-11-05 17:48 MDT, JvH).** "YEs - I agree", on Claude's points 3 and 4 (narrow v1.0; lighten the process) and the plan around them. **Proposed by** Claude (2026-11-05), in answer to JvH's question "are we overdoing our readiness for v1.0". **Adopted unchanged.**

**Context.**
- The audit (#186) showed that the data rigour is necessary. Missing constants, unrecorded sources and partisan wording are what an expert would catch first.
- The process around that rigour had grown beyond what the project needs:
  - 109 decisions in nine days, many of them on wording or display;
  - frozen display text, which needed a new taxonomy version (D-108) to reword one sentence;
  - two readers for checks a script can do.
- The v1.0 gate (D-028) also put outside review last, after every taxonomy cell is packaged or documented as a gap. External feedback is most useful early, while the framing can still change cheaply.

**Rules.**
1. **v1.0 is narrowed.** It is the datasets in hand, plus:
   - the data freeze;
   - the re-issue under standard 3.0.0 that closes the audit's provenance findings (D-107 rule 4);
   - the formal outside review (D-011, D-032);
   - the methods paper.

   Filling the remaining taxonomy cells moves to v1.x releases. Unfilled cells are shown as documented gaps, as now. This amends D-028's release gate (TAXONOMY §7, versions 1 and 2), recorded as deviation #23. The frozen files are not edited.
2. **Early informal expert feedback.** After v0.2 is tagged, one or two experts are invited to look at it. They are told it is an early preview, with the audit result and known issues public. This is not the formal review of D-032 and is not presented as one. Who, and how, is proposed separately for JvH's ruling.
3. **The decision log** records only choices that change what the Atlas says or how it measures: datasets, methods, definitions, assumptions, corrections, standards and releases, as the project rules say. Wording, display and layout fixes are recorded in the pull request and the changelog.
4. **Freezing** applies to tests, predictions, selection rules, method specifications and data standards. It is not applied to display text. Where a page renders a frozen document, a wording fix to the display is logged as a deviation and the page links to the frozen original. No new document version is needed for a wording fix.
5. **Readers.**
   - Two independent readers are kept for values and for anything a pass/fail test reads.
   - Where a script can verify the work, one reader plus the script is enough: hashes, links, counts, and transcription against a machine-readable table.

**Reason.** Keep the rigour where it protects the data. Remove it where it only slows the work. Bring outside eyes in early, while they can still change the framing.

**Alternatives rejected.**
- Keeping D-028's gate and process as they were.
- Formal review of v0.2. It is a preview, and D-032's review is for v1.0.

**Data seen.** The audit result and the project's decision record. No new data.

## D-111 — Completeness plan 1.1: the extra dark-matter-side review is Cirelli, Strumia & Zupan, evidence chapters only

**Ruling (2026-11-18 20:25, UTC−06:00, JvH).** "Proceed as reccomended". **Proposed by** Claude (2026-11-18), who weighed four candidates and recommended this one. **Adopted unchanged.**

**Context.**
- COMPLETENESS_PLAN step 1.1 reads the field's reviews in full and records every system, type and measurement route each one *uses as a test*. The result defines "complete" for the test-system checklist (1.3), taxonomy v3 (1.2) and the scope statement (1.4).
- Two MOND-side reviews are already listed (Famaey & McGaugh 2012; Banik & Zhao 2022), and two from the dark-matter side (Bullock & Boylan-Kolchin 2017; Salucci 2019). The plan left a fifth, dark-matter-side, review open for a ruling.
- Both dark-matter-side reviews deal with galaxies only. Clusters, the Bullet Cluster, lensing and the Milky Way reached the list only through the MOND-side reviews.

**Rules.**
1. The fifth review is **Cirelli, Strumia & Zupan, "Dark matter"**, SciPost Phys. Rev. 1 (2026), doi:10.21468/SciPostPhysRev.1, read from arXiv:2406.01705v3.
2. **Only its observational and astrophysical chapters are read:** ch. 1 (evidence, pp. 15–39), ch. 2 (distribution, pp. 40–68), §8.4–8.5 (cosmological and astrophysical anomalies, pp. 300–310) and ch. 11 (alternatives, pp. 394–406). The rest of the review is particle physics and detection, which fall outside the Atlas. This limit is stated wherever the checklist cites the review.
3. **The other four reviews are read in full,** all of their sections up to the references.

**Alternatives weighed.**
- Courteau et al. 2014, "Galaxy masses" (Rev. Mod. Phys. 86, 47): the best survey of measurement routes, but it covers galaxies only, dates from 2014, and is a mainstream methods review rather than one written from the dark-matter side. It is not read now; it can be added later as a neutral methods source if JvH rules so.
- Sales, Wetzel & Fattahi 2022 (Nature Astronomy 6, 897): dwarf galaxies only, largely overlapping Bullock & Boylan-Kolchin.
- Wechsler & Tinker 2018 (ARA&A 56): population statistics of the galaxy–halo connection, with few named test systems.

**Data seen.** Each candidate's bibliographic record and abstract or contents, plus the table of contents of arXiv:2406.01705v3, used to set the page ranges. No review body text had been read for this step when the ruling was made.

## D-112 — The next release is v0.3, built to earn the respect of working astronomers; Phase 1 cut to what it needs

**Ruling (2026-11-18 20:53, UTC−06:00, JvH).** "Don't call it for feedback but proceed", on Claude's option A. Before that (20:50): "I think we need to reframe the purpose of the first release. We want to impress and get attention so I can get meaningful feedback. I need respect to get this, but it does not need to be perfect." **Proposed by** Claude (2026-11-18) as option A of three. **Adopted with one change:** the release is not labelled as being for feedback.

**Context.**
- The project is run by an amateur, and says so (About, #207). Its aim now is serious attention from working astronomers, which needs their respect, not perfection.
- The completeness plan (Phase 1 in full) and the D-110 v1.0 track were taking the work towards process that a reader never sees.
- What a reader does see: the audit result (#186: no wrong value; provenance records incomplete for 250 of 254 rows, mostly because citation and licence text sits outside `sources.json`); the front page; and whether the famous test cases and the scope are addressed.

**Rules.**
1. **The next release is v0.3.** It is still marked preliminary and not peer reviewed (D-077). Its purpose is to be good enough to earn the respect of the working astronomers it is shown to. It is not labelled as a request for feedback.
2. **v1.0 keeps the meaning D-110 gave it** (the data freeze, the standard 3.0.0 re-issue in full, the formal outside review, the methods paper) and comes after v0.3.
3. **The v0.3 scope is `docs/plans/V0.3_PLAN.md`.** In short:
   - the front page leads with the cross-scale view;
   - provenance is complete for every shipped source (citation, licence and locator in `sources.json`), by re-issue with unchanged values;
   - a "Well-known test systems" section and a scope statement for both sides go on Coverage;
   - the D-038 effect on Carina and Crater II is stated;
   - accessibility and phone checks.
4. **The completeness plan is cut** to steps 1.3 (lean: the systems used by two or more reviews, plus CK-01's starting list), 1.4 and 1.5 (D-038 only). Taxonomy v3, the full exclusion audit and the accounts rule move to after v0.3.
5. **Deferred to after v0.3:**
   - the equilibrium test (D-109 rule 3; A2319 stays flagged);
   - X-COP stage 2 (#129);
   - the A9 builds (D-074);
   - the rest of the D-107 should-fix work that needs a new taxonomy version.

**Alternatives rejected.**
- Redefining v1.0 itself as this release: "1.0" invites full scrutiny of a preliminary release.
- No new release, with outreach on v0.2 alone: v0.2 shows the audit as not passed and has no limits section, and first impressions are hard to redo.

**Data seen.** The repository state: `sources.json` across the six v2 packages has a citation in 0 of 226 entries and a licence in 36. Also seen: the site's audit text, and `docs/sources/checklist-reviews.md`.

## D-113 — v0.3 narrowed to passing the audit, plus a front door for the site

**Ruling (2026-11-24 10:10, UTC−06:00, JvH).** "Yes - and begin with the page redesign." Before that (10:07): "we need to be more focused", pointing to the three audit findings. **Proposed by** JvH (the focus on the audit) and Claude (the three work items, the re-audit, and the front-door redesign, which JvH asked to include). Amends D-112 rule 3.

**Context.** The v0.3 plan of 2026-11-18 had five strands. The audit (#186) is what a sceptical reader checks first, and it did not pass on two counts: source records (250 of 254 rows) and methods text (210 of 254 rows). Methods text was not in the plan.

**Rules.**
1. **v0.3 contains four items:**
   1. source records: a minimal data standard 3.0.0 (citation, licence and locator on every source), then the six packages re-issued as v3 with every value unchanged, checked bit for bit;
   2. methods text completed for every row the site shows;
   3. the audit re-run on the v3 packages, its plan frozen before the sample is drawn; the result is published whether it passes or fails;
   4. a front door for the site: a front page that says in one line what the Atlas is, shows the cross-scale chart cleanly, states the release status and audit result plainly, and links onward. The full map tool moves to its own page with every control intact. A mockup is approved by JvH before it is built.
2. **Deferred to after v0.3,** in addition to D-112 rule 5: the well-known test systems section and the scope statement (completeness plan 1.3, 1.4), the D-038 note (1.5), the accessibility findings from pass 1, and the D-107 neutrality items that need new readings.
3. **Order:** the front-door mockup first (JvH, 2026-11-24); the standard 3.0.0 draft in parallel, as the critical path for the data work.

**Alternatives rejected.** The full D-112 scope (spreads effort across work a sceptical reader does not check first); the three audit items alone (the site would still open on a control panel with no front door).

**Data seen.** `docs/audit/AUDIT_RESULT.md` and `docs/plans/V0.3_PLAN.md` as of `a757c40`.

## D-114 — Data standard 3.0.0: source records and locators

**Ruling (2026-11-24 10:35, UTC−06:00, JvH).** "as recommended and merge 218". **Proposed by** Claude in `docs/plans/DATA_STANDARD_3.0.0_PROPOSAL.md` (#218). Implements D-113 rule 1.1.

**Context.** The audit (#186) found no wrong values in 254 rows. Provenance failed in 250 of them: `sources.json` had no citation (P1) and mostly no licence (P2), documents named in locators had no hashed record (P3), some locators gave no place or the wrong one (P4), and the KiDS archive's members were not hashed. Of the 226 entries across the six v2 packages, 36 stated a licence and none a citation.

**Rules.**
1. **Data standard 3.0.0** as written in `docs/data-standard.md` §13 and §10 items 19 to 24:
   1. every `sources.json` entry carries `id`, `kind`, `citation`, `identifier` and a structured `licence`;
   2. every document a value is read from is a hashed source;
   3. archives hash the members they read;
   4. every `source_ref` resolves through rules in `locators.json`;
   5. the descriptor agrees with `sources.json`.

   It is a major version because these fields become required. Packages stating 2.x stay valid as published.
2. **Q1: locators go in a separate `locators.json`.** Tables and `convert.py` are unchanged apart from the version label; a wrong place in a `source_ref` is corrected in the rule, quoted, and listed as a known issue.
3. **Q2: a document that cannot be retrieved as a file** gets `sha256: null` with a reason. It is listed as a known issue and counts as a provenance failure in the re-run audit. Where an arXiv version exists, that version is hashed and recorded.
4. **Q3: citation form** is one `citation` string plus an `identifier` object. Structured citation fields are left for the v1.0 re-issue.
5. **Re-issue test:** `docs/standard-3.0.0-reissue-test.md`, frozen with the standard before any v3 package is built. "Bit for bit" in D-113 rule 1.1 is made exact there. The version is part of every identifier and table header, so v3 tables must equal v2's byte for byte once those are mapped back. The one allowed exception is new issue numbers added to the `known_issues` column.

**Alternatives rejected.** Rewriting `source_ref` in the tables: cleaner tables, but every `convert.py` would change and the values could no longer be shown unchanged by a mechanical test. Accepting a document without a hash: it would loosen the provenance rule in order to pass the audit. Structured citations now: more work, with no gain for v0.3.

**Data seen.** The six v2 `sources.json` files and `source_ref` columns (counts only), and `docs/audit/AUDIT_RESULT.md`. No v3 package exists.

## D-115 — Dwarfs v3: one ruled deviation from re-issue test T2

**Ruling (2026-11-24, UTC−06:00, JvH).** "Change line 131 (Recommended)", in answer to the question put in the session. **Proposed by** Claude. **Deviation from** `docs/standard-3.0.0-reissue-test.md` T2 (frozen with D-114).

**Context.** T2 lets a v3 `convert.py` differ from v2's only on the version line. The dwarf converter builds the key it looks up in its frozen-reading record from its own version: line 131, `f"data/packages/{DATASET}/{VERSION}/reading/resolved.csv"`. Under v3 that key does not exist in `data/frozen/dwarfs-v2-reading.json` (frozen 2026-11-04), so the conversion stopped in CI. The other converters check their frozen files at the recorded paths and are not affected.

**Rules.**
1. In `aeg-d-dwarfs/v3/convert.py`, line 131 names the v2 path, `data/packages/{DATASET}/v2/reading/resolved.csv`. Line 132 still checks v3's own copy of `resolved.csv` against that frozen hash, so the check is unchanged. v3's reading files are byte copies of v2's.
2. T2 passes for this package with this one deviation named. `aeg.reissue_check` permits exactly this line for this dataset and reports it. T1 is unaffected: CI rebuilds v3 and requires the result to equal the committed tables, which equal v2's once the version labels are mapped back.

**Alternatives rejected.** Adding the v3 path to the 2026-11-04 freeze record: it would edit a historical record after the fact. Holding the dwarfs at v2 for v0.3: their provenance failures would stay unfixed.

**Data seen.** The CI log of the failed build (KeyError at line 131). No value was looked at.

## D-116 — Audit plan version 3: the re-run on the v3 packages

**Ruling (2026-11-24 15:37, UTC−06:00, JvH).** "rule as reccomended", on the proposal as amended at 15:29. At 15:29 JvH asked whether the plan could be less strict while still sound and defensible, and said "yes" to Claude's four changes. **Proposed by** Claude in `docs/plans/AUDIT_PLAN_v3_PROPOSAL.md` (#230). Implements D-113 item 3.

**Rules.**
1. **The plan:** `docs/audit/AUDIT_PLAN_v3.md` with `docs/audit/sample_v3.py`, frozen in `data/frozen/audit-plan-v3.json`.
2. **Q1, rows:** a fresh random sample of the six v3 packages, 220 rows from a frame of 3 750, at 5 % per package with at least 10.
3. **Q2, seed:** the NIST beacon pulse 24 h after the merge of the PR that completes the methods text (D-113 item 2).
4. **Q3, Part A verdict:**
   - **The three decision counts:** material discrepancies, provenance failures and blocking method gaps.
   - **Pass:** each has a 95 % Clopper–Pearson upper bound of at most 2.5 %, which allows at most one row each in 220.
   - **Incomplete:** some sampled row's source file cannot be supplied. Such rows are not replaced from the reserve.
   - **Strict verdict:** zero of everything, reported alongside the primary verdict.
   - **Corrections:** every error found is corrected by a new version, inside the threshold or not.
5. **Q4, late hashes:** a source hashed after it was read (dwarfs S111) passes only if both readers find the value in the hashed file. It is reported as its own count. A null hash is a failure.
6. **Q5, disagreements:** settled by a third fresh reader. Claude steps in only if all three differ, disclosed as not blind.
7. **Q6, files:** every file is checked against its recorded hash before a reader gets it. Files the workspace cannot reach are downloaded by JvH. No mirror or other version is substituted.
8. **Part B:** decided by term-scan findings and by checklist questions 1 to 3 (cause assumed, account favoured, label carries the result). Questions 4 to 6 are reported and resolved but do not decide. The strict verdict is reported alongside.

**Disclosed in the plan.** The pass rule was set after version 2's result was known. Most of version 2's 210 method-incomplete rows came from unstated constants (M1). No v3 row had been read.

**Correction during the proposal.** Claude first gave the Clopper–Pearson bounds from memory: 2.5 % for one error and 3.2 % for two, in 220 rows. Computed, they are 2.14 % and 2.83 %, so the threshold was set at 2.5 % rather than 3 % to keep the rule as described.

**Alternatives rejected.**
- **Re-checking version 2's 254 rows:** they are known rows, and the CI validator already checks every row's records mechanically.
- **Seeding when the plan is frozen:** the sample would be known while the methods text is still being written.
- **The zero-defect rule as the only verdict:** stricter than acceptance sampling usually is. It is kept as the reported strict verdict.

**Data seen.** Row counts per v3 package, read from the `role` column. A smoke test of the sampler with a dummy seed (`00ff`) drew 220 identifiers; its output was discarded, and no value was opened.

## D-117 — Dwarfs v3: locator correction for the gas inputs

**Ruling (2026-11-24, UTC−06:00, JvH).** "Fix the locator now (Recommended)", in answer to the question put in the session. **Proposed by** Claude, found while writing the dwarf methods page (D-113 item 2). Issue #232.

**Context.**
- All 60 dwarf gas observables carry the source_ref `Putman et al. 2021 Table 1, None`. They are 58 H I upper limits and 2 detections.
- The cause is in v1's converter: it read a column `Galaxy`, but `v1/reading/gas_values.csv` names it `galaxy_as_printed`.
- The values are right. The v3 locator gave only "table 1", so the row was not recorded in the package.
- `aeg-d-dwarfs/v3` is merged but not released.

**Rules.**
1. **The correction.** The one locator rule for that text, in `aeg-d-dwarfs/v3/locators.json`, now gives the galaxy's row, named by `galaxy_as_printed`, and the columns `l_MHI`, `MHI` and `Dist`. It quotes "None" as the text it corrects (data standard 3.0.0 §13 R4). It is listed under known issue #232.
2. **Nothing else changes.** The tables, `convert.py` and every value stay as they are (D-114 Q1).
3. **The checks are re-run.** T1 to T6 are run again and recorded; the T4 count becomes 19 corrections. The ledger and `REISSUE.md` say that the correction was added after the first run.

**Alternatives rejected.** Leaving the package as it is: the methods page would name the row, but the package's own record would stay vague until a later re-issue.

**Data seen.** The source_ref text and the column names of `gas_values.csv`. No value was looked at.

## D-118 — A pilot of the audit readings before the methods text is merged

**Ruling (2026-11-25 05:53, UTC−06:00, JvH).** JvH asked "What would a good scientist do?". Claude made the call: run a small blind pilot before merging the methods text (#231). It is logged here as the project instructions require.

**Why.** The methods test (`test_methods_text.py`) checks arithmetic and selection rules, but it was written by the author of the text, who knows the code. Only a reader who does not know the code can find steps the text leaves out, and those are exactly what the audit counts as method gaps. Piloting a preregistered procedure before the test proper is standard practice. It costs no rigour here, because the audit sample does not exist until 24 h after the text is merged.

**Rules.**
1. **The protocol:** `docs/audit/pilot_v3/PILOT.md`, committed before any pilot packet was opened. The packet builder, `docs/audit/build_packets_v3.py`, is committed with it.
2. **Rows:** 12, two per package, drawn with the public hash of main commit c0cf4c4 as seed and the prefix `aeg-pilot-v3`.
3. **Readers:** two fresh agents per package, with the audit packet and brief, plus an instruction to list every step they had to infer.
4. **Gaps:** every reported gap is fixed in the text before #231 merges, and listed in `docs/audit/pilot_v3/RESULT.md`. Discrepancies in values are investigated as exploratory.
5. **Overlap:** pilot rows that the audit later draws are kept and disclosed.

**Found while setting up the pilot.**
- **Unreachable hosts:** the workspace cannot reach the SPARC, KiDS, Baumgardt, Harris or IDIA VizieR hosts, nor the NIST beacon.
- **VizieR mirrors:** the other VizieR mirrors serve the same catalogue with different content bytes, so they cannot stand in for the recorded IDIA exports.
- **Values in the methods text:** two places held values of individual rows, the M54 bin radii and Tucana's printed radius and modulus. They were removed, so the text carries rules only (plan v3 §2.5).
## D-119 — X-COP v3: locator corrections for two E22 citations

**Ruling (2026-11-25, UTC−06:00, JvH).** "Correct the locators (Recommended)", in answer to the question put in the session. **Found by** both readers of the methods pilot (D-118), and checked by Claude in `hydromass.tex`. Issue #234.

**Context.** The `source_ref` text of the X-COP v3 observables makes two citations to Eckert et al. 2022 (`hydromass.tex`) that are wrong:
- **GOBS:** it cites "§3.4, l. 263" and says the column is the "non-parametric hydrostatic reconstruction". Line 263 is in §3.5 (Optimization). The source never says which of its two methods (nonparametric, or Einasto, l. 458) the released column holds; the package's own v2 reading found no such statement (`reading/model_form.md`).
- **GBAR:** it cites "l. 456" for the central galaxy's dynamical mass-to-light ratio. That is in §2.4.1, l. 101–112; l. 456 is the g_bar equation.

The values are unaffected. The package is merged but not released.

**Rules.**
1. **The corrections.** Two locator corrections in `aeg-d-xcop/v3/locators.json` give the right section and lines. Each quotes the text it corrects, and states in its note that "non-parametric" is an association, not a statement of the source. They are listed under known issue #234.
2. **Nothing else changes.** The tables, `convert.py`, the values and `model_dependence` (none) stay as they are (D-114 Q1).
3. **The checks are re-run.** T1 to T6 are run again and recorded. The ledger and `REISSUE.md` say the corrections were added after the first run.
4. **The methods page** for X-COP states the same facts.

**Alternatives rejected.** Correcting only the methods page: the package's own record would still cite the wrong places, and the audit's provenance check could flag these rows.

## D-120 — Audit v3: Claude merges the audit's record-keeping pull requests

**Ruling (2026-11-25, UTC−06:00, JvH).** "You are authorized to do what you need to do", given in the session in answer to which audit steps needed him.

**Rules.**
1. **What Claude may merge itself**, once its checks pass: the audit's records, namely the seed record, the sample and page choice, the reader packets and readings, the comparison, provenance results, adjudication, the verdict and the result write-up.
2. **What still needs JvH's ruling and "merge N":** anything that changes what the Atlas says or how it measures, including corrections, new package versions, changes to methods text or package data, a freeze break, any deviation from plan v3, and the v0.3 release.
3. **Disclosure.** Each such pull request says it was merged under D-120.

**Reason.** The audit's steps are fixed by plan v3 (D-116) and `RUN_STEPS.md`, all committed before the seed. Merging the records as they are made puts each step on the public record at once, in order, and adds no choice that could bend the result.

## D-121 — Audit v3 Part A: dwarf locator corrections, and v0.3 released with the failed result posted

**Ruling (2026-11-26, UTC−06:00, JvH).** "Correct locators in v3 (Recommended)" and "Release with fail posted (Recommended)", in answer to the two questions put in the session after the Part A verdict. Issue #243.

**Context.** Audit v3 Part A (plan v3, D-116) reproduced all 220 sampled rows: 0 material discrepancies and 0 method gaps. Its provenance check found 3 failures, all in the dwarfs (`docs/audit/run_v3/adjudication.csv`). That gives a one-sided 95 % bound of 3.49 %, above the 2.5 % threshold, so the verdict is **fail**. Claude then checked all 64 dwarf systems for the same two errors: there are 6 corrections across 5 systems, since Andromeda XXVIII has both (corrected from "6 systems" on 2026-11-26, D-123):
- **Ellipticity, Higgs et al. 2021:** recorded as p. 16 Table 3, but printed in Table 2 (column e). Andromeda XVIII, Andromeda XXVIII and Leo T.
- **M_V route "used by the paper":** the rule took M_V from the paper of the package distance, but for three systems it is printed in another paper, as the methods page says and the values confirm. Antlia II: Ji et al. 2021, not Vivas et al. 2022. Andromeda XXVIII: Slater et al. 2015, not Savino et al. 2022. Eridanus IV: Casey et al. 2025, not Cerny et al. 2021, which prints a different M_V.

**Rules.**
1. **The corrections.** Three Higgs rules give both tables and quote "Table 3 (Best-fit Sérsic parameters)" as the text they correct (data standard 3.0.0 §13 R4). The two M_V-route rules name the right papers and places. All are listed under known issue #243. The tables, `convert.py` and every value are unchanged (D-114 Q1). T1 to T6 were re-run and passed; the T4 count is 22 corrections.
2. **The verdict stands.** The audit is not re-scored. Its result is published as "fail (provenance)", with the corrections listed beside it.
3. **v0.3 is released** once the corrections and the Part B resolutions are merged, with the audit result on the site and in the release record.
4. **A fresh audit (v4)** runs before v1.0 and the methods paper, under a new frozen plan with a new seed.

**Alternatives rejected.** A new dwarfs v4 package: the change is to locators only, in a package not yet released, which is the same case as D-117 and D-119. Holding v0.3 until a new audit passes: it delays a release whose values all reproduced, and the failure is published either way.

**Data seen.** The audit's readings and adjudication, the cited pages of Higgs 2021, Ji 2021, Vivas 2022, Slater 2015, Savino 2022, Casey 2025 and Cerny 2021, and the package values of the six systems.

## D-122 — Audit v3 Part B: resolutions of the neutrality findings

**Ruling (2026-11-26, UTC−06:00, JvH).** In answer to the three questions put in the session on `docs/audit/run_v3/partB/neutrality_v3.md`: "Keep, with a stated reason (Recommended)" for B3 (the site name) and for B13 (the D-097 dwarfs), and "Yes, as proposed (Recommended)" for B1, B2, B4 to B12 and the three factual errors.

**Rules.**
1. **B3, site name: no change.** The name names the subject the Atlas describes, as a field guide is named for what it covers. The About page says, in both layers, that the Atlas also shows where the pull ratio is 1 or below.
2. **B13, D-097 dwarfs: no change.** Systems taken off the map on their sources' statements stay listed as "recorded, not plotted", with each source quoted, so nothing is hidden.
3. **Site text (this PR and the next):**
   - B2: "pull ratio" is the plain name for g_obs/g_bar; "extra pull" names the phenomenon only.
   - B4: reading guidance for points below the line, in both layers; About says "differs from".
   - B5: the mass view is a change of units; the symbol is M_g,obs = g_obs r²/G.
   - B6: "Pull budget" and "Detected share" are removed.
   - B7: two reviews organised around the other main account are added, read at source and recorded in `docs/sources/related-compilations.md`. The heading becomes "The g_obs–g_bar comparison for one kind of system".
   - B8: the Tests template wording.
   - B11: the Coverage wording. `docs/plans/TAXONOMY_v2.md` (D-108) is hash-frozen and is not edited, so a note under it on the Coverage page gives the neutral reading.
   - B12: "a flat cosmology", replacing "Flat ΛCDM".
   - The X-COP "non-parametric" claim on Methods and the system pages, and the X-COP v3 plain status line.
4. **Package and registry text (separate PRs, each for "merge"):**
   - B1: the KiDS "halo" wording.
   - B9: the KiDS dataset title.
   - The X-COP v3 GOBS column description.
   - B10: a "kind not settled" label.
   - The dwarf citation arXiv IDs.

   Released versions are not overwritten.
5. **Part B is re-counted** once all the PRs are merged. It passes only if no deciding finding is left unresolved.

## D-123 — v0.3: independent check of the corrections, then release

**Ruling (2026-11-26, UTC−06:00).** JvH: "I'm ok with the rulings, as long as they are what a good scientist would do." Claude made the call, as the project's operating rule 6 allows ("what would a good scientist do?").

**Rules.**
1. **The corrections are re-read blind before release.** The audit's corrections were made by Claude, so two fresh blind readers re-read the five corrected dwarf systems with the frozen brief and tools. Result: 5 of 5 agree, and every input was found at its corrected locator (`AUDIT_RESULT_v3.md` §6). This is exploratory; the audit is not re-scored.
2. **v0.3 is released** with the audit stated as observed:
   - values reproduced;
   - provenance failed;
   - the records found are corrected and independently re-read;
   - the rate after the corrections is to be measured by audit v4 (D-121 rule 4).
3. **No further changes before release.** The SPARC locators not naming Inc and e_Inc, and the open Part B findings under questions 4 to 6, go to v0.4 as known issues. Audit v4 should test a stable target.
4. **Count corrected.** D-121 said "6 systems". It is 6 corrections across 5 systems, because Andromeda XXVIII has both errors. D-121, the audit result, the known issue and issue #243 are corrected, with notes.
5. **Publication.** JvH publishes the GitHub release, which mints the Zenodo version DOI, as for v0.2. Claude then records it under "Release record — v0.3" and adds the version DOI to CITATION.cff.

**Why.** An author checking his own corrections is the bias the audit exists to remove. A blind re-read costs little and changes what can honestly be claimed: the corrections are verified, not just asserted. Releasing now, with the failure stated, keeps the record versioned and citable. Holding the release would not make the result any truer.

## D-124 — v0.3: correct the site's known factual errors before release (amends D-123 rule 3)

**Ruling (2026-11-27, UTC−06:00).** JvH asked, "shouldnt we fix the problems first, or should we do this on the next release?". Claude made the call under the project's operating rule 6.

**Rules.**
1. **Fixed before v0.3.** These are statements on the site that are wrong or overstated, all from the audit v3 Part B readers' notes, each checked at its source. No data, record or package changes.
   - About: the v1.0 scope (D-110); the release history; the citation, which named v0.1; the plain analytics note, which said "now fixed".
   - Methods: the row and bin counts now say recorded against plotted; the confidence level of the X-COP errors; the SPARC error formula now credits Lelli, McGaugh, Schombert & Pawlowski 2017 (arXiv:1610.08981), confirmed on arXiv.
   - System pages: the plain text now says where each slider is, following its scope.
   - Reproduction: the GC plain status follows the source's "could be due to"; "Points that match" becomes "Points with no flag"; the SPARC v3 plain status keeps issue #8.
   - Dataset pages: the plain licence line is no longer stated as settled; the index badge says "Re-issue test" for v3.
2. **Left for v0.4.** Missing plain-language versions of technical text, the SPARC locators that don't name Inc and e_Inc, missing source routes, and the other wording points. These make no statement false, and audit v4 should test a stable target.
3. **Known issues** fixed in v3 (#222, #225, #227, #232, #234) are closed when v0.3 is released and listed in its release record.

**Why.** A citable release should not knowingly carry false statements when they are cheap to fix. Gaps and unknown errors are a different matter: they are disclosed and measured by audit v4, not patched piecemeal.

## D-125 — v0.4 scope and audit plan v4

**Ruling (2026-11-27, UTC−06:00, JvH).** "Text only, then audit v4 (Recommended)" and "Yes, as described (Recommended)", in answer to two questions put in the session (`claude/WORKPLAN_2026-11-27.md` in the project).

**Rules.**
1. **v0.4 is text only:**
   - methods text, from the audit v3 readers' notes (`docs/audit/run_v3/gaps_triage.md`);
   - site plain/expert parity, number-to-source routes and stated reasons for thresholds, from the 41 audit v3 Part B findings under questions 4 to 6.

   The v3 packages are released and are not changed unless an error is found; a change would be a new package version. The SPARC row locators not naming Inc and e_Inc are not an error, so no SPARC v4 is made.
2. **Audit plan v4** is plan v3 with only these declared changes:
   - input values are compared at the source's precision, and binary floats (FITS) within a relative 1 × 10⁻⁶, not as exact strings;
   - the per-dataset methods pages are formally in the Part B page set;
   - a fresh sample of the same size and strata, with the same thresholds.

   It is frozen with the trigger commit once the v0.4 text work is merged, and the seed follows 24 h later (as D-116).

## D-126 — Two new lenses: the assumption envelope and the systematics lens

**Ruling (2026-11-29, UTC−06:00, JvH).** "I want them. Make sure we are being truly neutral." The design below is Claude's, on JvH's instruction to make the neutral and scientifically respectable choices. JvH rules it by merging this entry.

**Why.** The envelope answers the first question a referee asks: how much of what is shown depends on the published assumptions, point by point and as a population. The systematics lens is the standard null check: does a system's offset at fixed g_bar depend on how, or how well, it was observed? Both describe the data and take no side.

**Rules.**
1. **Assumption envelope.**
   - **Lines:** each measurement is drawn as a line from its value with every dataset-wide adjustable assumption at its registered minimum to its value with every one at its registered maximum. The values are computed by the registry's own formula text.
   - **Three running medians of log (g_obs / g_bar) per dataset:** at the sources' defaults, at all minima, and at all maxima.
   - **Binning:** in log g_bar, 0.25 dex wide for datasets with at least 200 plotted points and 0.4 dex otherwise. A bin needs at least 8 points (4 for the smaller datasets).
   - **Two numbers per dataset:** the median per-point span, and the median vertical distance between the minimum and maximum running medians where both exist ("each point moves", "the pattern at fixed g_bar moves").
   - **Excluded:** distance and inclination, which are measurement uncertainties, not assumptions.
   - **Left out and counted:** points whose g_obs or g_bar is ≤ 0 at a range end.
   - **No envelope:** datasets without adjustable assumptions say so.
   - **Wording:** the ranges are stated to be the sources' published ranges, not statistical intervals.
2. **Systematics lens.**
   - **Available for:** datasets with at least 20 plotted systems that have per-system properties. At present that is SPARC, the dwarfs, the globular clusters and the strong lenses.
   - **Offset per point:** log (g_obs / g_bar) minus the median of the same dataset's points within ±0.1 dex in log g_bar. That is a running median of the data, not a fitted relation.
   - **One value per system:** the median offset of its points.
   - **Continuous properties:** quintile bins, each with its median and a bootstrap 95% interval (2,000 resamples, fixed seed). Also the Spearman rank correlation with a bootstrap 95% interval.
   - **Categorical properties:** each group's median, with a bootstrap 95% interval when the group has at least 5 systems; groups under 5 are drawn as open markers. Also the median difference from the largest group, with a 95% interval, for every group of at least 5.
   - **Statistics:** no p-values and no word "significant". Every view states how many properties are shown, and that with k properties about 1 − 0.95ᵏ of views would show one interval excluding zero by chance.
3. **Which properties (the property rule).**
   - **Every per-system property** the source records, whose values come from the source, not computed by the Atlas, and that is either:
     - a condition of the observation: how, from what data or how well it was measured, such as distance method, inclination, quality flag, redshift method, line-of-sight dataset; or
     - an observed global quantity of the system as tabulated: luminosity, surface brightness, size, metallicity, redshift.
   - **Excluded:** identifiers, free text, Atlas flags and Atlas-derived quantities.
   - **Thresholds:** a continuous property needs values for at least 20 systems; a categorical one needs at least two groups of 5 or more.
   - **Order:** all eligible properties are offered, in the order of the source's table, never ranked by effect.
4. **Neutral presentation, for both lenses.**
   - **No fitted curves:** no relation, interpolating function or halo model is drawn.
   - **Channels:** dynamics and lensing are never pooled.
   - **Words:** "running median", not "relation" or a named relation; "offset", not "residual from".
   - **Styling:** no colour or emphasis that depends on a result; every property looks the same whatever it shows.
   - **Plain-language text** says what is shown and never suggests a cause.
   - **Every parameter above** is shown on the view or one tap away.
5. **What was known.** Exploratory previews were made on 2026-11-29 before these rules (`docs/exploratory/2026-11-29-lens-previews/`). They used the bins and window above, and four SPARC properties: inclination, surface brightness, distance method and Q. Their results were seen: no clear dependence on the first three, and Q = 3 about 0.47 dex lower. That is why rule 3 takes every eligible property and no selection, and why no threshold here was set from a result.
6. **When.** These are new site features, built after the audit v4 readings end and released no earlier than v0.4. Their parameters are fixed here; a change is a new decision.

**Amendment (2026-11-29, UTC−06:00, JvH).** "Amend and build." Three changes, made before any lens was built:
- **Rule 6, timing, replaced.** The lenses may be built and merged before the audit v4 run starts (the seed time, no earlier than 2026-12-01T17:50:37Z), or after its readings end; never during the run. Audit plan v4 freezes the methods text and the package data, not the site, and audits main as it stands when the run starts, so lenses merged before then are part of the audited site and are listed in the result's differences from the trigger. If the build is not finished and checked by then, it waits until after the readings. Their parameters stay fixed here; a change is a new decision.
- **Rule 3a, added.** A property derived from the same measurements as g_obs is excluded, because its correlation with the offset is partly built in. For SPARC this removes V_flat, which is read from the same rotation curve.
- **Rule 2, clarified.** Upper limits are left out of the offsets: an upper limit is not a value, so it has no offset. Points not plotted at the sources' defaults (g ≤ 0) are not in the envelope count "left out at a range end"; the map's own note already counts them.

## D-127 — Audit v4 Part B: the neutrality findings resolved

**Ruling (2026-12-01 12:53, UTC−06:00, JvH).** "I accept the proposals", in answer to the resolutions Claude proposed in `docs/audit/run_v4/partB/neutrality_v4.md` (#275). **Proposed by** Claude (2026-12-01). **Adopted unchanged.**

**Rules.**
1. **Changed (N1 to N9, N13):**
   - KiDS-1000: "halo" wording and the `hot_gas_halo` identifier are no longer shown in the Atlas's voice;
   - the plain map and About texts no longer presume an excess or a mass;
   - "detected matter", not "visible matter", on the front page;
   - Salucci 2019 is cited by its quoted title;
   - "flat cosmology", not "flat ΛCDM", in the strong-lens distance assumption;
   - X-COP: the central galaxy's stellar mass is labelled as from a dynamical mass-to-light ratio, in both layers;
   - Methods no longer ties the lenses to a "research tradition".
2. **Released package text is not edited.** Where the wording is in a released package file, the site shows the corrected wording (`site/src/lib/wording.mjs`), and the dataset page lists every correction. The next re-issue of each package carries them. The build fails if a listed original is no longer found.
3. **N10:** the globular-cluster summary quotes the source ("could be due to the ongoing tidal disruption"). The exclusions of D-097 to D-100 stay as ruled. Whether hedged source wording should remove a system from the map is decided with N11.
4. **N11:** the equilibrium rule still applies only to dispersion data, as the pages disclose. The D-109 rule 3 equilibrium test is scheduled as the **first methods item after v0.4**, and the pages say so instead of "after v0.2".
5. **N12:** no change to the site name (D-001; D-122 B3).
6. **Errors of fact from questions 4 to 6, fixed:**
   - "Two people read the paper" (lens pages) becomes "Two AI readers";
   - the X-COP v2 plain result no longer says "passed";
   - GC v2 is no longer called current;
   - the plain v3 audit paragraph says that Claude made the final calls, not blind;
   - the Reproduction tile states what its denominator counts;
   - "Error bars are one sigma" is qualified for X-COP;
   - the X-COP summary no longer says "non-parametric" (D-119).
7. **Open, reported, not deciding:**
   - the remaining plain-layer gaps (dataset-page titles and column sections, status-block labels, measurement-table headers, Methods "Display choices", the Tests account template, the Known issues expert text);
   - the count in issue #156: its record lists 10 systems and 9 measurements, which one reader read as nine galaxies;
   - quotation marks on the two D-097 lines the term classifier flagged.

   They go in one follow-up pull request. The Systematics lens binning (Q4) stays as ruled in D-126.

**Data seen.** The audit v4 Part B findings (`run_v4/partB/`), the built site at `f005b03`, and the Salucci 2019 title read at arXiv:1811.08843.

## D-128 — Dwarfs: which confidence level when a source prints more than one upper limit

**Ruling (2026-12-01 13:26, UTC−06:00, JvH).** "go as recommended". **Proposed by** Claude (2026-12-01), to fix the one blocking method gap of audit v4 (Triangulum II, m000058; `AUDIT_RESULT_v4.md` §2.4). **Adopted unchanged.**

**Rules.**
1. **The rule.** Where a paper prints an upper limit on σ at more than one confidence level, the level the paper quotes as its result (in its abstract) is used. The level used is recorded on every limit row (`x_dwarfs_sigma_limit_level`) and shown on the system page, in both layers.
2. **Effect.** In dwarfs v3 the rule covers two rows, and both already follow it: Segue 2 (Kirby et al. 2013, "with 90% (95%) confidence is σv < 2.2 (2.6) km s⁻¹", abstract) and Triangulum II (Kirby et al. 2017, "σv < 3.4 km s⁻¹ (90% C.L.)", abstract; Table 3 also prints < 4.2 at 95 %). **No value changes and no new package version is needed.** The methods text gains the rule.
3. **The other five limit rows** (Draco II, Aquarius III, Hydra II, Reticulum III, Andromeda XII) have sources that print one level only, or none (D-062). Read 2026-12-01 in the packet copies, hash-verified: Cerny et al. 2026 (95 % credible), Geha et al. 2026 (σ95 column), Fritz et al. 2019 (90th percentile), Collins et al. 2013 (no limit; D-062).

**Alternative rejected.** Always use the highest level printed (95 %). It would move two points (Segue 2 2.2 → 2.6, Triangulum II 3.4 → 4.2 km s⁻¹), override the authors' headline results, still leave a mix of levels, and need a new package version.

**Data seen.** The seven upper-limit rows of dwarfs v3, their recorded levels, and the sources' printed limits. The rule does not depend on any g value.

## D-129 — A Milky Way entry from published rotation curves

**Ruling (2026-12-04 06:33, UTC−06:00, JvH).** "I rule A". **Proposed by** Claude (2026-12-04), after Gaia DR4 (released 2026-12-02) made the Milky Way rotation curve an active topic. **Adopted unchanged.**

**Rules.**
1. **Scope.** The Atlas adds a Milky Way entry built from published circular-velocity curves. The first candidates are the four Gaia DR3-based curves of Jiao et al., Ou et al., Wang et al. and Zhou et al. (exact references to be confirmed at source). Curves based on Gaia DR4 are added as new versions when they are published.
2. **Published only.** The Atlas does not build its own rotation curve from Gaia data. Tracer selection, distance calibration and the equilibrium model (Jeans equations, asymmetric-drift correction) are the source's choices and are recorded as its assumptions.
3. **One curve per source.** Each group's curve is shown separately, never averaged or merged, so that the spread between groups is visible as a systematic.
4. **g_bar must be published too.** A source is used only if it gives or cites the baryonic mass model used for g_bar. The Atlas does not choose a Milky Way baryonic model of its own. If a source gives no model, its g_obs may be shown, but no g_obs/g_bar ratio is computed from it.
5. **Usual package rules.** Licence, machine-readable table, method, assumptions, units and file hash are checked before anything is built. If the licence is unclear, the Atlas links to the source instead of redistributing it.
6. **Timing.** Built after the v0.4 release, not in it.
7. **Open sub-question, for a later ruling.** Whether arXiv preprints count as published sources for this entry, or only refereed papers. Most DR4-based curves will be preprints for months.

**Alternatives rejected.** (B) Wait and use only DR4-based curves: cleaner, but the entry would be months away. (C) Build a curve from DR4 data: it would make the Atlas a party to the contested outer-curve question.

**Data seen.** None. Ruled before any of the four papers' tables were read.

## D-130 — GC distances and luminosities from the database author's values

**Ruling (2026-12-14 10:00, UTC−06:00, JvH).** "I'll rule A." **Proposed by** Claude (2026-12-14), after the database author's reply. **Adopted unchanged.**

**Context.** On 2026-12-13, H. Baumgardt replied to the Atlas's note of 2026-11-27 (D-086). He said the use of his database "should largely be OK". He recommended his distances from Baumgardt & Vasiliev (2021; arXiv:2105.09526) instead of Harris (2010), and called the luminosities in his database more accurate than Harris's. He also said he is updating the database for Gaia DR4. GC v1 to v3 use Harris (2010) for both the distance (used to convert r½ to kpc) and L_V (from M_V,t).

**Rules.**
1. **Known issue now.** Issue #281 states both recommendations and how each moves the values: g_obs/g_bar scales as 1/d, and g_bar scales as L. No value is recomputed before v4.
2. **GC v4 inputs.** Distances and luminosities come from the author's database, each with its own source record, hash and stated uncertainty. Harris (2010) stays only where the database gives no value, and those clusters are listed.
3. **Timing.** v4 is built from the database's Gaia DR4 update once it is posted. If no update is posted by 2027-02-28, v4 is built from the values current on that date.
4. **Released versions** v1 to v3 stay unchanged.
5. **Permission.** The reply is recorded as the author's agreement to the dispersion values appearing in Atlas downloads with his papers cited. The package's licence status is updated in v4.

**Alternatives rejected.** (B) Build v4 now and v5 after the DR4 update: this changes the inputs twice. (C) Keep Harris: it ignores the source author's correction.

**Data seen.** None. No value was computed with the new inputs before this ruling.

## D-131 — Release v0.4

**Ruling (2026-12-14 15:47, UTC−06:00, JvH).** "merge 280 and 282, release v0.4". **Proposed by** Claude (2026-12-14). **Adopted.**

**Rules.**
1. **What is released:**
   - the v0.4 text work (D-125 rule 1);
   - the envelope and systematics lenses (D-126);
   - the audit v4 result (`docs/audit/AUDIT_RESULT_v4.md`), stated as observed: Part A passed and Part B passed, with both strict verdicts not passed;
   - the fixes that followed it (D-127, D-128, and D-127 rule 7 in #280).

   The datasets are the v3 packages, unchanged.
2. **Gate met.** The D-086 notices for the flags this release shows were sent on 2026-12-14: X-COP A3158 (#178) and KiDS (#168, #169). Replies are not a gate (D-086 item 2). The KiDS notices were late, because v0.3 already showed those flags; this is recorded on the issues.
3. **Not in this release:** D-129 (Milky Way entry) and D-130 (GC v4 inputs). These are rulings for later work. Known issue #281 is open.
4. **Publication.** JvH publishes the GitHub release `v0.4`, "v0.4 - Preliminary (not peer reviewed)", marked pre-release, which mints the Zenodo version DOI. Claude then records it under "Release record — v0.4" and adds the version DOI to CITATION.cff and README.

**Why.** Everything D-125 scoped for v0.4 is done, the audit ran on a stable target, and the notices the release depends on are sent. Waiting for replies would change nothing that a later version could not carry.

## D-133 — Solar System limit: sign, the 20 to 30 au statement, and the review's caution

**Ruling (2026-12-23 22:04, UTC−06:00, JvH).** "Yes", to Claude's question "Do you accept P2, P5 and P7 as recommended?" **Proposed by** Claude (2026-12-23) in `docs/plans/A0_PACKAGE_SPEC_DRAFT.md`. **Adopted unchanged.** On 2026-12-23 20:59 to 21:00 JvH had asked what to do while a data request waits and said "Yes" to starting on the Solar System limit.

**Rules.**
1. **Sign (P2).** The extra acceleration is stored with the source's sign, and the convention is written in `method`. Sereno & Jetzer 2006's convention is settled at the version of record by two readers. If it cannot be settled, that source's rows are stored as bounds on the magnitude (the larger of the two printed ends), flagged, and the page says why.
2. **The 20 to 30 au statement (P5)** of Sereno & Jetzer 2006 is recorded, not plotted: no confidence level is attached to that statement itself (the stricter reading of D-036 item 3).
3. **The review's caution (P7).** Fienga & Minazzoli's section on supplementary perihelion advances is read in full before the specification is frozen. If it says such advances cannot be read as bounds, the rows that rest on them become recorded, not plotted, and that is put to JvH before any conversion.

**Not ruled.** P1, P3, P4, P6 and P8 to P10 of the draft specification, which stays a draft. It is frozen only after the readings and a further ruling.

**Reason, as proposed.** Each rule takes the reading that adds least of the Atlas's own judgement to what the sources print.

**Alternatives rejected.** Writing to the authors before settling the sign; reading the paper's general "2-σ" as covering the 20 to 30 au statement.

**Data seen.** The bound values as printed in `docs/sources/search-log-A0.md` (2026-10-29). The two default sources were read on 2026-12-23 for conventions only. No value was converted or plotted.

## D-134 — Solar System limit: bounds built on derived quantities are recorded, not plotted; D-036's default rule is not changed now

**Ruling (2026-12-23 22:14, UTC−06:00).** JvH: "What would a good scientist do?", in answer to three questions put by Claude after reading A (`docs/sources/reading-A0-readerA-2026-12-23.md`). Under project rule 6 the call is Claude's, made and logged here. **Not blind:** the bound values of every source concerned were already printed in the search log.

**Rules.**
1. **Sereno & Jetzer 2006, Table 2** (bounds from the formal uncertainties of EPM2004 mean motions) follows Table 1: recorded, not plotted. The review that triggered D-133 rule 3 gives the same reason for both: a bound built on the uncertainty of a quantity derived inside one framework. The source itself calls those errors formal and possibly underestimated.
2. **One default source is accepted for now.** The default view rests on Wallin, Dixon & Page 2007 alone (20 to 100 au), and the page says so in plain words. This holds only if that paper's version of record and the second reading confirm what the preprint says.
3. **D-036 item 3 is not amended now.** Direct refits by an ephemeris team (Fienga et al., search-log rows R4 and R5) stay recorded, not plotted, because they state a residual criterion and no confidence level. They are shown on the system page with that criterion quoted.
4. **The limitation is published.** The page and a known issue state that the default rule selects on a stated confidence level, that the review regards direct refits as the sound method, and that the tighter recorded bounds exist.
5. **The rule is revisited in the next protocol version,** written and frozen before the next search for this cell, where it can be reworded without knowing which bounds it will admit.

**Reason.** The rule for what counts as a default was written on 2026-10-29, before the bounds were weighed. Changing it now, after seeing that the change would admit tighter bounds, is a change made with the answer in view, however good the methodological argument. Removing rows on a stated methodological ground, and keeping them visible, does not carry that risk in the same way; adding rows by loosening a rule does. A one-source limit that is honestly labelled is weaker than it could be, and it is defensible.

**Claude's earlier lean, withdrawn.** In the message putting the questions, Claude leaned towards admitting the direct refits. That lean is withdrawn for the reason above.

**Alternatives rejected.** Keeping Table 2 plotted with a flag; amending D-036 now to admit a stated residual criterion; holding the whole package until the next protocol version.

**Data seen.** The bound values printed in `docs/sources/search-log-A0.md`; reading A. No value converted or plotted.

## Release record — v0.4 (2026-12-15)

Recorded here because the decision log covers releases (D-110 rule 3). This entry is not a new ruling.

- **Tag and release:** JvH published the GitHub release `v0.4`, "v0.4 - Preliminary (not peer reviewed)", marked pre-release, on commit `07bbe37`, at 2026-12-15T15:42:32Z (D-131).
- **Zenodo,** read from the Zenodo records API on 2026-12-15:
  - version DOI **10.5281/zenodo.25245228**, publication date 2026-12-15;
  - concept DOI (all versions) 10.5281/zenodo.23864355, which now resolves to v0.4;
  - file `extragravitation/atlas-v0.4.zip`, 12.1 MB (12,120,097 bytes), md5 `4dd486b49a92d882df43e3a40e1833db`.

  The record keeps the "isDocumentedBy" link to the protocol (10.5281/zenodo.23780203). Its Notes field is the version-neutral preliminary note, so the v0.3 problem of a note naming the wrong version did not recur.
- **Contents:**
  - the six v3 datasets, unchanged from v0.3;
  - the v0.4 text work;
  - the envelope and systematics lenses (D-126);
  - the audit v4 result: Part A and Part B passed, and both strict verdicts did not pass;
  - the fixes that followed (D-127, D-127 rule 7, D-128).
- **D-086 notices** for the flags shown were sent on 2026-12-14. The KiDS notices were late (#168, #169).

## Release record — v0.3 (2026-11-27)

Recorded here because the decision log covers releases (D-110 rule 3). This entry is not a new ruling.

- **Tag and release:** JvH published the GitHub release `v0.3`, "v0.3 - Preliminary (not peer reviewed)", marked pre-release, on commit `8c13406`, at 2026-11-27T15:21:35Z (D-121 rule 3, D-123, D-124).
- **Zenodo**, read on the record page on 2026-11-27:
  - version DOI **10.5281/zenodo.24593351**;
  - concept DOI (all versions) 10.5281/zenodo.23864355, which now resolves to v0.3;
  - file `extragravitation/atlas-v0.3.zip`, 10.9 MB, md5 `812777ae99bd2184f3f7dd32e9589d36`.

  The record keeps the "isDocumentedBy" link to the protocol (10.5281/zenodo.23780203). **Its Notes field says "Version 0.2 is a preliminary pre-release"**, carried from `.zenodo.json`. The file is now version-neutral for later releases; the v0.3 record's note is corrected by JvH on Zenodo.
- **Contents:** the six v3 datasets (data standard 3.0.0), the methods text for every row, and audit v3. Part A failed on provenance (3 of 220 rows; 0 material discrepancies), and its records are corrected and independently re-read. Part B passed after D-122.
- **Known issues closed on release:** #222, #225, #227, #232 and #234 (fixed in v3, D-124 rule 3). #243 was closed by its fix (#244).

## Release record — v0.2 (2026-11-06)

Recorded here because the decision log covers releases (D-110 rule 3). This entry is not a new ruling.

- **Tag and release:** JvH published the GitHub release `v0.2`, "v0.2 - Preliminary (not peer reviewed)", marked pre-release, on commit `07a3434`, at 2026-11-06T17:47:08Z (D-077 rule 2, D-107).
- **Zenodo:**
  - version DOI **10.5281/zenodo.24017479**;
  - concept DOI (all versions) 10.5281/zenodo.23864355;
  - file `extragravitation/atlas-v0.2.zip`, 7.5 MB, md5 `bf21d34415a9c051e0df3b23ff57e0f6`.

  The record shows the preliminary note and the "isDocumentedBy" link to the protocol (D-078 rule 3).
- **Contents:** the six v2 datasets, with the audit v2 result (did not pass; zero value errors) and the X-COP v2 audit result (values and provenance pass; neutrality findings resolved in #204).

## Implementation record — D-009 visitor analytics (2026-11-06)

This entry records how D-009 was implemented. It is not a new ruling.

- **Tool:** Cloudflare Web Analytics, automatic setup on extragravitation.org.
- **Mode:** "Enable", chosen by JvH on 2026-11-06 at 13:05 MDT, so visitors from all countries are counted.
- **What it collects,** per Cloudflare's documentation:
  - the page, country, referrer and device type, in aggregate;
  - no cookies or browser storage;
  - IP addresses discarded at the edge, with no fingerprinting.

  This matches D-009.
- **Correction.** Before JvH chose the mode, the counter was already active in Cloudflare's default mode for free accounts ("Enable, excluding visitor data in the EU"). It is not known since when. Meanwhile the About page said the counter was "not active yet". That statement was inaccurate. It is corrected on the page, with a dated note.


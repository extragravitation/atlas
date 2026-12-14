# Changelog

All notable changes to the Atlas are recorded here. Site releases (v0.1, …) are numbered separately from dataset versions (see `docs/decisions.md`, D-006 and D-010).

## Unreleased

- **D-130:** GC v4 will take distances (Baumgardt & Vasiliev 2021) and luminosities from the database author's values instead of Harris (2010), as he recommended. It is built from his Gaia DR4 update, or from his current values if no update is out by 2027-02-28. Known issue #281.

- **D-129:** a Milky Way entry is ruled, built from published circular-velocity curves (four Gaia DR3 curves first; DR4 curves added as they are published), one curve per source, and only with a published baryonic model. Built after v0.4.

- **D-128:** dwarf methods text states which confidence level is used when a source prints an upper limit at more than one level (the level the paper quotes as its result). Closes audit v4's one method gap (Triangulum II). No value changes. The level is shown on dwarf system pages in both layers.

- **D-127, audit v4 Part B resolved:** wording fixes from the neutrality review (KiDS "halo" wording and identifier, plain map and About texts, "detected matter" on the front page, the Salucci title quoted, "flat cosmology" for lenses, X-COP's central-galaxy stellar mass labelled as from a dynamical mass-to-light ratio, Methods lens wording) and errors of fact (lens-page readers, X-COP v2 plain result, GC v2 status, audit adjudication disclosure, Reproduction denominator, error-bar level, X-COP "non-parametric"). Corrections to released package wording are shown on the site and listed on each dataset page; the files change at re-issue. The equilibrium test is scheduled first after v0.4.

- **Map, two new lenses (D-126, amended 2026-11-29).** *Envelope* (plain: "Assumptions") draws each measurement as a line across its dataset's published assumption ranges, with running medians at the low ends, the defaults and the high ends, and a table of how far each point and the pattern move. A row of chips (or a table row) shows one dataset alone, with the others as faint grey context and the axes fitted to it; hovering or tapping a point draws its own range bold and gives both ends in the tip; a key names the three median line styles; the focus is in the view URL. *Systematics* (plain: "Compare") plots each system's median offset from its dataset's running median at the same g_bar against a property its source records, with quintile or group medians, bootstrap 95% intervals, Spearman ρ and the 1 − 0.95ᵏ note. Both are linked in the view URL. The built numbers match the exploratory previews.

- **D-126:** two new lenses are ruled, to be built after the audit v4 readings: the assumption envelope and the systematics lens. Their parameters and a property rule are fixed in advance. The exploratory previews are kept in `docs/exploratory/2026-11-29-lens-previews/`.

- **Home page, datasets list:** a seventh entry, "Planned", with a dashed dot and a link to Coverage. It names the kinds still without data, taken from the frozen taxonomy (A0, A1, A2, A7, A8, A10) and the cosmic-epoch gap.

- **Navigation:** the scale strip is in the main navigation, second after the map ("Scale strip"; plain layer "Size strip"). The map links to it under the legend. Before, only the footer and one line on the home page linked to it.

- Interface audit, second part:
  - **Phone header:** the brand and a ☰ menu, which holds the pages, search, reading layer and theme. The preview notice is one line ("Preview · not yet reviewed · What this is"). On the map, the kicker is hidden and the title is smaller, so the chart now starts on the first screen (top at 451 px of 664 on an iPhone 13; before, below it).
  - **Map "Showing" line:** settings that differ from the default appear as chips, each cleared with one tap, plus "Reset all". On the map these replace the site-wide changes bar.
  - **Points, Marks and Colours notes:** one visible line each; the full text is behind an arrow.
  - **Map title:** smaller on desktop too.

- Map interface (A1, B3, B4; JvH 2026-11-29):
  - **Lens tabs:** moved from the side rail to directly above the chart, on desktop and phone (in Explore, above the chart instead of a tab). Each lens has a one-line description in both layers; the full text is under "More about this lens" (an ⓘ in Explore). The greyed-out surface-density button is removed; its note is in the full text.
  - **Lens changes:** points glide to their new places, about 0.5 s, unless the reader asks for reduced motion.
  - **Sliders:** grouped by dataset, with a count of changed sliders. Each slider shows a one-line purpose (both layers), its range ends, a default tick and a "Reset to default" button once moved. Range wording, notes and sources are under "Range, sources and notes".
  - **While a slider is dragged:** every moved point's place at the sources' defaults is shown faintly.
  - **"Change ▸" is now "More settings ▸":** it opens Explore, with every setting beside the chart.
  - **Interface audit fixes (phones):**
    - A tap on a point shows a bar pinned to the bottom of the screen with the system's name, its ratio and "Open page". Before, the floating tooltip covered about 40% of the chart and the selected-system card was 3,400 px further down the page.
    - Touch targets are at least 44 px.
    - In Explore the zoom buttons sit beside the plot, so the chart is 30% taller, and axis ticks thin out when the plot is narrow, so labels no longer collide.
  - **Leaving Explore on a phone:** a "Chart settings" title, a Done button at the top right, swipe the panel's handle or tab row down, Back, or Esc.
  - No value, range or method changes.

- Map, phones: tapping a point now selects its system on the first tap. On iOS Safari the hover tooltip shown by the tap's emulated mouse movement made Safari treat the tap as a hover and drop the click, so the card stayed at "None selected". Touch taps now skip the hover path; the tap selects and shows the tooltip ("Selected").

- Audit plan v4 (D-125): `docs/audit/AUDIT_PLAN_v4.md`, frozen with `sample_v4.py`, `choose_pages_v4.py` and `compare_v4.py` (`data/frozen/audit-plan-v4.json`). It is plan v3 with only the declared changes: the trigger and seed, a fresh key prefix, inputs compared within a relative 10⁻⁶, the methods pages in Part B, and packet completeness checked before any reader starts.

- Site plain/expert parity, part 3 (D-125): each per-dataset methods page has a plain version of every section, in place of a three-line summary. The lensing methods text says "flat cosmology", not "flat ΛCDM". The outcomes of the 41 findings are recorded in `docs/audit/run_v3/partB/parity_triage.md`.

- Site plain/expert parity, part 1 (D-125; audit v3 Part B, questions 4 to 6):
  - plain wording: SPARC gas includes helium; the map card; the Methods stance (Einstein's gravity for lensing, even-handedness, the five kinds of content); About states the search result; the X-COP v3 page names its version;
  - Coverage: the epoch-cut caption, and the reasons for the 0.30 cut (D-066, D-033);
  - GC methods: the reason for the 80 % coverage rule (D-036), and the source's own words for NGC 2298 and Pal 5 (D-098);
  - Hydra II: the source text's "None" is explained beside it (#232).
- Methods text (D-125): amended from the audit v3 readers' notes, with each source claim checked at the source; triage in `docs/audit/run_v3/gaps_triage.md`.
  - SPARC: e_Vobs, where Inc, e_Inc and R are read.
  - KiDS: what the README says about column 1, and the basis for reading it as g_bar.
  - GC: spacer rows, the mwgc.dat reading rule, the same-year tie.
  - Lenses: R10 columns and names.
  - Dwarfs: the And XVI PWR column, the ellipticity conventions (Higgs e, Munoz ε_s, Wang Fornax rows), "(own)" and "(cited)" moduli, Munoz page numbers.

## v0.3 — 2026-11-27 (preliminary pre-release, not peer reviewed; DOI 10.5281/zenodo.24593351)

Summary: the six datasets were re-issued under data standard 3.0.0 (v3), the methods text is complete for every row, the front page was redesigned, and a second frozen audit was run. The audit reproduced all 220 sampled values from their sources and **failed on provenance**: 3 rows recorded the wrong place for an input. Those records are corrected and were independently re-read (D-121, D-123). Its neutrality part passed after the fixes of D-122. The rate after the corrections is to be measured by audit v4.

- Site factual corrections before release (D-124): About (v1.0 scope, release history, citation, analytics note); Methods (recorded and plotted counts, X-COP error level, SPARC error-formula attribution); slider location in plain text; Reproduction plain wording (GC, SPARC #8, flags); dataset licence line; "Re-issue test" badge.

- Audit v3 result (D-116): `docs/audit/AUDIT_RESULT_v3.md`. Part A fails on provenance (3 of 220 rows; 95 % bound 3.49 %; 0 material discrepancies, 0 method gaps); Part B passes after D-122. It is linked from the front page, About and Reproduction, next to the version 2 result.
- Site (D-122, B10): systems whose kind the sources or readers do not settle (70 systems: 61 lenses, 8 dwarfs and Crater) are shown as "kind not settled", not under A7 "Galaxies in unusual configurations". This is done in the pages, with the logic in `site/src/lib/kind.mjs`; the package code stays A7 (D-114 Q1). The Coverage page counts them separately.
- Methods, dwarfs (D-122, found by audit v3 Part B and by a dwarf reader): the σ row of the per-system table paired the selected paper with another paper's arXiv identifier and place in 33 of 64 rows. `make_input_tables.py` looked the place up by value_id alone, which restarts at v1 for every paper. It now keys on the paper as well; every σ row's text now names the cited paper and agrees with the package locator. The values and locators were always right.
- aeg-d-kids1000-rar v3 and aeg-d-xcop v3, D-122 (audit v3 Part B): column descriptions reworded in `convert.py` and the packages rebuilt; only ECSV header lines and `datapackage.json` change, no value or table cell. KiDS: "the authors' assumed hot-gas distribution", not "halo" (B1), and the title "KiDS-1000 weak lensing, stacked isolated lenses (Brouwer et al. 2021)" (B9). X-COP: the GOBS description no longer says "non-parametric" (D-119). The re-issue test allows these exact texts under D-122; T1 to T6 pass. The released v2 packages are unchanged.
- Methods (D-113 item 2): each dataset has a page with its complete method, `methods/<dataset>/`, generated from `docs/methods/datasets/<dataset>.md`. The page gives every constant with its source, every input with the file and place it is read from, and every step and selection rule. The dwarf page has a per-system table of where each input is read, generated with printed values removed. `pipeline/tests/test_methods_text.py` recomputes g_obs and g_bar from the inputs each row names, following only the written steps, and compares them with the published values. It also checks the globular-cluster selection rules and the dwarf luminosity and gas routes, and reimplements the lens formulas independently. It checks arithmetic and rules, not the reading of sources or whether a stranger can follow the text. **Correction:** the methods page called the lens gas term of 0.12 % cold gas. It is the hot-gas component; cold gas is 0, with a range of 0–2 % (the values were always as registered).
- aeg-d-xcop v3, D-119: locator corrections for two E22 citations in the source text. Line 263 is in §3.5, not §3.4, and the source does not state that the released g_obs is its nonparametric reconstruction. The dynamical mass-to-light ratio is at l. 101–112, not l. 456 (#234). No value changes; T1 to T6 re-run and passed.
- aeg-d-dwarfs v3, D-121: locator corrections found by audit v3. The Higgs 2021 ellipticity is in Table 2, not Table 3 (Andromeda XVIII, Andromeda XXVIII, Leo T), and the M_V route names the paper that prints M_V (Antlia II: Ji 2021; Andromeda XXVIII: Slater 2015; Eridanus IV: Casey 2025) (#243). No value changes; T1 to T6 re-run and passed.
- aeg-d-dwarfs v3, D-117: the gas inputs' locator now gives each galaxy's row of Putman et al. 2021 Table 1; the source_ref text reads "None" there, from a column-name error in v1's converter (#232). No value changes; T1 to T6 re-run and passed.
- aeg-d-gc-baumgardt v3: re-issued under data standard 3.0.0 (D-114). Its tables equal v2's (T1), and its `convert.py` differs only in the version line (T2). All 169 entries in `sources.json` are now cited and licensed. These are the three database pages, the 160 radial-velocity files, the Harris catalogue, the four VizieR exports and the e-print; all were already hashed. No document is added, because every value is read from these files. Five rules locate all 2,800 distinct `source_ref` values. The Harris rows are located by part and column, with the row fixed by the system's cluster name. No value changes.
- aeg-d-dwarfs v3: re-issued under data standard 3.0.0 (D-114) and now the current version. Its tables equal v2's (T1), and its `convert.py` differs only in the version line (T2). `sources.json` now holds 113 entries: v2's 19 files plus every original paper a locator names, in the version read, each cited, licensed and hashed. 72 earlier hashes were re-downloaded and are identical; 18 papers were hashed for the first time. Van de Rydt et al. 1991, read in ADS scans, had no hash and failed T7 run 1; under the ruling after that run, ADS's PDF of the same scans was hashed and T7 passed on run 2 (#227). 307 rules locate every `source_ref`, taking places from the reading records where the text gives none. **Correction:** the Munoz 2018 M_V locators say Table 1, but M_V is in Table 6 (#227). No value changes. By ruling D-115, the dwarf converter also changes line 131, the key of its frozen-reading check, which names its own version; T2 records it. `aeg.fetch` now skips documents marked `fetch_in_ci: false` (verified once); the reachability check pauses between requests.
- aeg-d-strong-lensing v3: re-issued under data standard 3.0.0 (D-114) and now the current version. Its tables equal v2's (T1), and its `convert.py` differs only in the version line (T2). All 28 sources now carry citation, identifier and licence, with citations built from the arXiv records read on 2026-11-24. A new entry hashes the SLACS V e-print that the R_e locators cite by line. 29 rules resolve all 116 `source_ref` values. **Correction:** four R21 redshifts cite an IOP table that was never recorded; the values were checked in arXiv Table 2, and the locator rule now points there (issue #225). No value changes.
- aeg-d-xcop v3: re-issued under data standard 3.0.0 (D-114) and now the current version. Its tables equal v2's (T1), and its `convert.py` differs only in the version line (T2). All seven sources now carry citation, identifier and licence, and three locator rules resolve all 327 `source_ref` values; the line citations to Eckert et al. 2022 were checked at source. **Correction:** v2 recorded the arXiv non-exclusive licence for all five e-prints; three carry CC BY 4.0 on arXiv. Site: content-keyed logic (the package-note edits from the X-COP neutrality audit, the D-109 flag, the version-specific text) now follows a re-issue's previous version through `contentKey`, so v3 shows everything v2 showed. The exclusion register repeats X-COP v2's seven rows for v3; the site build now fails if a re-issue does not repeat its previous version's exclusion rows.
- aeg-d-sparc v3: re-issued under data standard 3.0.0 (D-114) and now the current version. Its tables equal v2's (T1), and its `convert.py` differs only in the version line (T2). It adds source records with citation, identifier and licence, a hashed entry for the SPARC paper's arXiv e-print (the first hash recorded for it), and six locator rules that resolve all 19,412 `source_ref` values. **Correction:** 26 gas rows cite §3.4 of the paper, which has no §3.4; the statement is in §3.3, l. 199 (issue #222). It is corrected in the locator rule; no value changes.
- aeg-d-kids1000-rar v3: the first package re-issued under data standard 3.0.0 (D-114), and now the current version. Its tables equal v2's (T1; rebuilt in CI from the canonical release), and its `convert.py` differs only in the version line (T2). It adds source records with citation, identifier and licence, a hashed entry for the paper's arXiv e-print, the seven release members' hashes, and three locator rules that resolve all 135 `source_ref` values. No value changes. New tools: `aeg.reissue_check` (T1 to T6, run in CI) and `aeg.reach` with its workflow (T7). Dataset pages now show each source's citation, identifiers and licence. Validator: a locator rule may cite a document beside the archive the value is read from; the member is checked against the archive.
- Validator: the data standard 3.0.0 rules (§10 items 19 to 24, D-114), with synthetic tests that each break one rule. The standard validator now runs on every package in CI; before this it ran only by hand. A package stating 3.0.0 also gets every 2.x rule: the old check would have treated any version not beginning with "2." as 1.x.
- D-114: data standard 3.0.0. Every source record gets an id, a citation, an identifier and a licence. Every document a value is read from becomes a hashed source, and archive members are hashed. Every `source_ref` resolves to a source and a place through a new `locators.json`. No column, unit, meaning or value changes. Frozen with the v2→v3 re-issue test (`docs/standard-3.0.0-reissue-test.md`) before any v3 package is built. 2.5.1 moves to `docs/data-standard-2.5.1.md`, unchanged.
- Site front door (D-113): a new front page with what the Atlas is, the cross-scale chart (every plotted measurement at the sources' defaults, drawn at build time from the package rows, no fitted relation), the release status with a link to the audit result, routes onward and the six datasets with counts computed from the data. The full map moves to `map/`; old map links that carry a view open it there. The top menu is cut to six items (Map, Systems, Coverage, Datasets, Methods, About); Scale strip, Tests and Known issues move to the footer and the front page. No data or method changes.
- D-113: v0.3 narrowed to passing the audit (source records, methods text, re-run audit) plus a front door for the site; other v0.3 items deferred.
- Site: the default page description (used in search results and link previews) now describes the comparison, not a result. The old wording implied an excess at every scale, which star clusters do not show.
- Site identity: the Atlas logo (G1) in the header, as the browser-tab icon, home-screen icon and link-preview card; the site name in the header now set in Inter Tight (self-hosted, as the other fonts). All files are generated by `brand/make_brand.py`; usage and colours in `brand/README.md`. The mark is drawn, not plotted from data; its colours show position along the sweep, not datasets.
- Site: a contact address, info@extragravitation.org, in the footer and in a new Contact section on About. A plain email link; no form, so nothing is collected.
- D-112: the next release is v0.3, built so that working astronomers take it seriously; still preliminary. Scope in `docs/plans/V0.3_PLAN.md`: complete provenance in every package by re-issue with unchanged values, a front page that leads with the cross-scale view, well-known test systems and a scope statement on Coverage, the D-038 effect stated, and accessibility fixes. v1.0 follows. The completeness plan is cut to what v0.3 needs.
- Completeness plan 1.1: D-111 (the fifth field review is Cirelli, Strumia & Zupan 2026, evidence chapters only). The five reviews were read in full under a brief committed beforehand, one reader per review plus a name-scan script. The result is `docs/sources/checklist-reviews.md`: 132 named systems used as tests (37 by both sides), the measurement routes each review uses, four corrections to CK-01, and one boundary question for step 1.4.
- CI: the workflows run on the ubuntu-24.04 image instead of ubuntu-latest. After GitHub moved ubuntu-latest to Ubuntu 26.04, rebuilding the globular-cluster package (v1 and v2) from the same hash-verified sources and package versions gave 14 g_obs rows whose values and uncertainties differ in their last digits (largest relative difference 1.2e-14), which failed the byte-for-byte table check. No published value changes. Bit-for-bit reproduction is stated for a fixed OS image.
- Completeness plan, phase 0 (wording only): the Coverage and Methods pages now describe v1.0 as narrowed by D-110 (data in hand, data freeze, standard 3.0.0 re-issue, formal outside review, methods paper; remaining cells in v1.x). The Coverage page shows the selection protocol as frozen (2026-10-29, commit 817bc5a, Zenodo 10.5281/zenodo.23780203) and notes above the frozen release gate that D-110 (deviation #23) narrowed it. MASTER_PLAN_v2 §8 has a dated note pointing to D-110. The completeness plan and its two inputs (AU-02, CK-01) are added to `docs/plans/`; the continuation guide is brought up to date.
- D-009 implemented: Cloudflare Web Analytics, which counts visits by page, country, referrer and device in aggregate, with no cookies and no stored IP addresses, covering visitors from all countries. **Correction:** the About page had said the counter was not active, but Cloudflare had enabled it by default (excluding EU visitors). The page now says so, with a dated note.

## v0.2 — 2026-11-06 (preliminary pre-release, not peer reviewed; DOI 10.5281/zenodo.24017479)

- X-COP v2 audit (plan frozen in #183; seed NIST pulse 2/2016139) run on 2026-11-06 and published as observed (`docs/audit/AUDIT_RESULT_XCOP_v2.md`; #203):
  - values: 10 of 10 sampled rows agree with the source files within 1e-12;
  - provenance: no failures;
  - neutrality: 5 must-fix findings on layer consistency and routes to sources, resolved in #204 (`docs/audit/neutrality_xcop_v2.md`).
- Site: X-COP v2 audit fixes (#204):
  - error legends follow the package's level columns (no "one sigma" where the source states no level);
  - Atlas-computed terms are labelled as such, and scope labels come from `applies_to`;
  - the plain subtitles state the hydrostatic assumption as an assumption;
  - A2319's slider range is labelled as the dataset-wide range;
  - cluster counts are computed from the rows;
  - a note by the hydrostatic-bias slider lists the g_bar terms that cannot be adjusted while only total g_bar is released.
- About: "Related compilations", 19 published works read at source, with what the Atlas adds (`docs/sources/related-compilations.md`; #202).
- Site: ECSV column descriptions decode YAML escapes; TeX in quotes inside rendered package documents is shown readably (#201). Known issues are listed on dwarf, globular-cluster and lens system pages (#199).
- D-110: v1.0 is narrowed to the datasets in hand plus the data freeze, the standard 3.0.0 re-issue, the formal outside review and the methods paper; filling the remaining taxonomy cells moves to v1.x (deviation #23). Lighter process: the decision log only for what the Atlas says or measures; no frozen display text; two readers only for values and test inputs (#200).
- D-109: the pull-budget chart stacks only detected components; "extra pull" means g_obs/g_bar everywhere, and the "Excess" lens is renamed "Ratio"; one written equilibrium test for every equilibrium-based method, applied after v0.2 (A2319 flagged until then); TeX in quotes shown readably with a "show as read" control; the reason for the lens z < 0.30 cut is stated on the pages (#194–#197).
- Site: audit fixes, batches A to C (#195, #196, #197):
  - system-page uncertainty sections, asymmetric map error bars and g_bar bars, and an uncertainty table with status, scope and plain text;
  - text pages, the known-issues page and plain layers;
  - the D-109 changes.
- Known issues for the audit's provenance findings P1–P4 (#190–#193).

- D-108: taxonomy version 2 (`docs/plans/TAXONOMY_v2.md`, frozen in `data/frozen/taxonomy-v2.json`). One release-gate item is reworded so that it no longer describes a kind by an expected result (audit finding N3): it now reads "the high-acceleration end of the range: the Solar System (as a limit) and globular clusters". The gate is unchanged in effect. The Coverage page renders version 2 and links version 1, which stays frozen (deviation #22) (#189).
- Site: audit fixes, first batch (D-107 rule 2; #188). Site text only; no package or value changes.
  - N1, N2: Methods no longer uses the names or terms of particular accounts outside the accounts section.
  - N4: lens system pages state D-094's correction (g_obs/g_bar ∝ 1/D) in both layers.
  - Home, Methods and the system-page chart now say that Newton's gravity from the detected matter "matches" the observed pull, a statement about the baseline only (audit finding T1).
  - T4, in part: the KiDS hot-gas variant is described as an "assumed hot-gas component" in site text and in the registry's display text; the remaining wording is package text and changes at re-issue.
  - Methods gains "Conversion steps and constants" (audit findings M1–M7): the constants and their sources, and the KiDS, globular-cluster, dwarf and lens conversion steps.
  - The audit result is linked from the Reproduction and About pages.
- D-107: the audit v2 result ships with v0.2, as observed and not re-scored. Before the v0.2 tag the site text is fixed (N1–N4, M1–M8, and the should-fix findings in batches). The v2 packages ship unchanged; the provenance failures P1–P4 are recorded as known issues (#190–#193). After v0.2, data standard 3.0.0 makes `citation` and `licence` required on every `sources.json` entry, and the affected packages are re-issued under it, each with its own frozen test (#187).
- Audit v2 (plan D-082) run on 2026-11-05 and published as observed (`docs/audit/AUDIT_RESULT.md`; #185, #186). It does not pass:
  - values: zero material discrepancies in 254 sampled rows (95 % upper bound on the rate 1.4 %);
  - provenance: failures in 250 of 254 rows, mostly a missing citation or licence field in `sources.json`;
  - methods text: incomplete for 210 rows (M1–M8);
  - neutrality: 4 must-fix and about 120 should-fix findings.
- X-COP v2 audit plan frozen on merge (`docs/audit/AUDIT_PLAN_XCOP_v2.md`; D-090 rule 3, D-106 rule 4; #183).
- D-106: X-COP v2 is published now, and the authors are invited the same day to review it; their wishes are followed, and a correction becomes a new version. This replaces D-090 rule 5's wait for consent. Corrects D-105's statement that the shared archives are the authors' public release (#181, #182).
- `aeg-d-xcop/v2` (data standard 2.5.1): g_obs and g_bar as released by Eckert et al. 2022 for the five clusters with stellar data (A644, A1795, A2029, A2142, A2319), 109 rows; v1 is kept and marked superseded. Part B of the frozen test passes (13 of 13 items); part A's failed checks stand as run (D-091). A644 carries D-092's note (#136); A3158's negative masses (#178) and the part A row-count erratum (#179) are known issues (#180, #182).
- D-105: X-COP v2 part B. The seven clusters without stellar data get systems rows and exclusion-register entries, no measurement rows; the `mass_model_choice` term is sized from all three of part A's mass pairs; the hydrostatic-bias slider is kept with v2 references and the intracluster-light slider is dropped; the stated radial range is an exclusion only with explicit exclusion wording (#172).
- `aeg-d-strong-lensing/v2` (data standard 2.5.1): no value changes. The θ_E error moves from g_obs to g_bar on the 107 class A rows; distance and H0 enter g_obs as uncertainty terms (D-094, D-104). Frozen test passes, 13 of 13 items (#165, #166, #171, #176).
- `aeg-d-kids1000-rar/v2` (data standard 2.5.1): no value changes; all 45 bins kept. KiDS-bright bins 1–8 (beyond the source's isolation limit) and the hot-gas variant are recorded, not plotted, following the source (D-103; D-096 rules 2 and 3). Passes the re-issued frozen test (`REPRODUCTION_REV3.md`); the first test's item 11 failed and is reported. Known issues #168 and #169 (#164, #170).
- `aeg-d-gc-baumgardt/v2` (data standard 2.5.1): passes all 13 items of its frozen test. M54 drops the three bins beyond 200″ that Baumgardt 2017 excluded (D-096). NGC 2298 and Pal 5 are recorded, not plotted (D-097 to D-099). Adds 27 uncertainty terms and notes on the nine Harris calibration clusters (#160). Known issue #159 (#150, #151, #157, #162).
- `aeg-d-dwarfs/v2` (data standard 2.5.1): passes all 13 items of its frozen test. v1's values on 62 rows; Phoenix II takes the source's preferred certain-members σ and Fornax its stated best-fit Sérsic radius, with the previous values kept as alternative rows (D-098 rule 5, D-101). Eight systems whose sources state they are out of equilibrium or tidally disrupted are recorded, not plotted (D-097, D-100). Adds 34 uncertainty terms. Known issue #156 (#149, #151, #157, #161).
- D-104: strong lenses v2. H0 terms are sized as H0 values, not as the sources' α shifts; central black holes are not added to g_bar (their sizes rest on the lens's own dispersion) and are recorded in the baryon inventory; for lenses with no printed light profile, the θ_E error's effect on g_bar is not computed, and the page says so (#163).
- D-103: KiDS-bright points beyond the source's isolation limit are recorded, not plotted, with the source's quotations; the KiDS v2 test is re-issued as a new frozen file. The source gives the limit both as 0.3 and as 3 h70⁻¹ Mpc (#169) (#163, #164).
- D-102: Tollerud 2012's velocity windows are not applied, because they are drawn in figures and never printed as numbers (#156); Tucana V stays a possibility (#157).
- D-101: Fornax takes the source's stated best-fit Sérsic radius; Hercules is unchanged (#155).
- D-100: D-097's classes refined: a closed list of states, more hedge words, and only statements about the system itself count (#154).
- D-099: data standard 2.5.1 (extension columns a registry formula reads); which distance source counts for D-097; Harris's dynamical-parallax calibrators do not trigger D-036 #6; D-097's classes made mechanical (#148).
- D-098: D-096 rule 2 applies only to the same data points; D-097 uses three classes (finding, possibility, neither); NGC 2298 and Pal 5 are findings; Phoenix II follows the source's preferred value. Corrects two statements in D-096 and D-097 (#147).
- Exclusion register (`data/registry/excluded.csv`, data standard §5), checked by `aeg.check`. System pages of systems recorded but not plotted say so in both layers, with the source's quotation (#152). Pages of excluded dwarfs give their g_obs and g_bar, which stay in the tables and downloads (#167).
- Site fixes: dataset pages list every known issue that names them (#143); PASS badges in the right colour, not-plotted reasons restored, and X-COP v2 result links (#184).
- D-092: X-COP v2 A644's 19 points are shown, with a neutral note in both layers, while its g_bar construction is with the authors (#136, #137).
- D-091: X-COP v2 test part A. The frozen result stands; a factual error in the test is recorded as a dated erratum, not re-scored (#179); what the Atlas shows next comes from a new test built from the authors' answers (#132).
- D-090: X-COP v2 is the one exception to D-083 item 3 ("v2 equals v1"); the frozen audit runs as frozen, on v1; X-COP v2 gets its own audit; the seven clusters without stellar data are recorded, not plotted (#129) (#130).
- D-087: one rule for `model_dependence`: `observable_form` only where a fitted form stands in for missing data; applied through the v2 re-issues (#110).
- D-086: before a release flags a source's data, its authors are sent a notice; a reply is not a release gate. Notices for SPARC (#8), X-COP (#19) and the Baumgardt database (Pal 1).
- D-095: data standard 2.5.0 adds `acceleration_released`, for accelerations released by a source (KiDS-1000, X-COP 2022).
- D-096: where a source states a choice (a preferred value, data it excluded, a fiducial baseline), the Atlas follows it, for every row of every v2 package.
- D-097: a written test for when D-025 excludes a system as out of equilibrium: a firm statement in the system's own source excludes it; a stated possibility keeps it plotted, with the quotation.
- D-094: corrects D-064 item 4. For strong lenses, g_obs/g_bar depends on distance at first order (∝ 1/D), as the sources state; v2 carries distance as an uncertainty term (#139).
- D-093: data standard 2.4.0, from step A of the validation plan. Optional columns for a confidence level the source does not give and g_bar as a bin coordinate; a stated point-scale term kept out of the error bars; a ruled exception to "v2 equals v1"; and a rule for radii that are both coordinate and input. Earlier packages are unchanged.
- Step A completed: uncertainty readings for dwarfs, globular clusters and lenses (two readers each, adjudicated at source).
- D-089: X-COP v2 will be built from Eckert et al. 2022, at the X-COP team's recommendation (2026-11-03). The paper is read and the test frozen before the shared files are opened.
- D-088: X-COP v1 treats the released stellar-mass profiles as spherical, but the source says they are projected (#124). This was the Atlas's error. The X-COP v1 page now states it. v2 will carry the stellar term as an upper bound, and correct it only from data that determine the correction.
- Site: the KiDS-1000 dataset page now states that its g_obs error bars are the released ESD errors only. The paper adds 0.1 dex for the ΔΣ-to-g_obs conversion (§4.4), and the release omits it, so the bars are smaller than the paper's. Found in the step A reading (#118). No data changed.
- Site: a failed reproduction test is now labelled "Not fully reproduced, on record" (previously "Failed, on record") on the Reproduction and dataset pages. This makes clear that it is the Atlas's reproduction of the source that did not fully match. Results, counts and records are unchanged.
- D-083 phase 1 (site):
  - dataset pages list each package's uncertainties by scale, with sizes and sources;
  - galaxy pages list the uncertainties shared by the whole galaxy, with this galaxy's distance and inclination errors, and the g_bar band says it is galaxy-wide;
  - the map's per-point error bars use the point-scale columns where a package gives them.
- D-085: Patterns section planned, after the D-083 site work (`docs/plans/PATTERNS_PLAN.md`): RAR, BTFR and flat rotation curves now. The central density relation and Sancisi's law are deferred.
- Review readiness (D-080): new datasets frozen; fidelity first.
  - SPARC #8: the archival CDS tables equal the served tables, so the data-version hypothesis is not supported (#100).
  - X-COP #19: A2029 and A2319 archive values traced to other published X-COP papers; A644 not found (#101).
  - Independent audit plan frozen (D-081), then corrected to cover all six shipped datasets (D-082, version 2; 254 rows).
  - Site: new Reproduction page. It shows every shipped dataset's frozen test, result and open mismatches, with the test fingerprints recomputed at build. It also links the audit plan.
  - SPARC licence (#9): the CDS record's licence URI and VizieR's general usage rules recorded in `SOURCE.md`. The licence page itself is still unread.
  - Site: SPARC dataset page shows the authors' selection (Lelli et al. 2017 §II.1) beside all points. The build asserts the frozen test's count of 2 694.
  - Data standard 2.2.0 (D-083), frozen on merge:
    - uncertainty scales (point, system, dataset);
    - optional point-scale error columns;
    - an uncertainty-terms table listing every shared term and every term a source does not give.

    The validator implements it, with synthetic tests. 2.1.0 is kept at `docs/data-standard-2.1.0.md`.
  - D-084: SPARC, KiDS-1000 and X-COP v2 meet the current standard in full. Data standard 2.3.0 (frozen on merge) adds the baryonic quantity `v_circ_component` and the step `potential_from_density`.
  - `aeg-d-sparc/v2` (standard 2.3.0): same values as v1, bit for bit. Reproduction test passes.
    - g_obs errors are split into point scale (velocity) and system scale (inclination, distance).
    - An uncertainty-terms table lists every shared term (8), including the point-scale g_bar error the source does not give.
    - It has 16 021 observables and the 2.0 columns.
    - An independent second reading agrees on 32 269 values and found the SPARC table's header layout error.
    - The site uses the latest version of each dataset for the map and system pages. Earlier versions stay published and are marked superseded.
  - Strong lensing `RESULT_SUMMARY.md`: two stale status lines corrected (shipped; projected-point mark added in #95).

## v0.1 — 2026-11-01 (preliminary pre-release; DOI 10.5281/zenodo.23864356)

- A9 galaxy clusters:
  - search and screening (#90);
  - epoch cut z < 0.30 (D-066); joint fits and stacks (D-067); measured stars (D-068, issue #91); no summing of member catalogues (D-069); X-COP modelled-star clusters (D-070);
  - printed luminosity × registered ratio counts as measured stars (D-071), screened in Round L with rules QL1–QL6 (D-072);
  - precedence rule frozen (D-073); 116 of 319 clusters below z = 0.30 have measured stars (coverage v3);
  - gas-coherence record (#92) and the A9 route: case studies, a LoCuSS one-radius layer and a CHEX-MATE watch (D-074).
- A6 strong lensing: search and screening (#89); eight rules (D-063); baryons projected into the Einstein cylinder (D-064); precedence rule frozen (D-065).
- Data standard 2.1.0 (D-076 item 4): `einstein_mass` added to the observed side; 2.0.0 text kept as `docs/data-standard-2.0.0.md`; packages stating 2.0.0 unchanged and valid.
- `aeg-d-strong-lensing/v1` (A6 strong lensing, data standard 2.1.0; #93, #94):
  - **212 lenses recorded:** 94 plotted, one projected value each at the Einstein radius (SLACS 48, S4TM 37, SL2S 2, SNELLS 3, MANGA 2, MNELLS 1, NGC 6505 1); 11 recorded with reasons; 107 in the epoch gap at z ≥ 0.30 (D-066). 33 more have no measured lens redshift and are listed in `checks/not_tabulated.csv`.
  - **Rulings:** D-075 (gas, fallback record, input forms, conventions, IMF and profiles) and D-076 (gas term G1, S4TM Salpeter top, SNL-1 record, standard 2.1.0).
  - **Tests:** test 1 passes 1496 of 1496 (version 5). Version 2 failed on 4 numbers that one reader had not recorded. Version 4 had weakened the test, and that was reversed. Earlier outputs are kept. Test 2 passes 8503 of 8503; tests 3 and 4 pass.
  - **Reported checks:** the Einstein-mass formula against SLACS IX (median 1.000, N 48); the profile step against SLACS's printed masses inside R_E (median 1.002, SD 0.045).
  - **Sliders:** `a6s_stellar_imf` and `a6s_gas_in_RE`.
- **Site: A6 lenses (#95).**
  - A map layer with a ring-and-centre-dot mark, kept separate from 3D points (D-064).
  - 212 lens pages with each lens's real-data figure (lensing mass against stars and gas inside R_E).
  - The dataset page shows the tests, the funnel and both checks; the Coverage page counts the epoch gap.
  - Dataset counts in prose are read from the data.
- Accessibility first pass (#14, `docs/reviews/2026-10-31-accessibility-pass-1.md`): focus ring on the search box, 24 px download links, keyboard-reachable command block, no sideways scrolling at 320 px; axe-core reports 0 violations on 68 page runs. Four findings left for a ruling or a later pass.
- `aeg-d-dwarfs/v1` (A5 dwarf galaxies, data standard 2.0.0): 65 systems, 64 plotted as one value each at the 3D half-light radius (And XII as an upper limit, D-062), And XIII recorded only. Gas (D-058), metallicity (D-059), Υ_V envelope with slider `dw_stellar_ml` (D-060), inputs (D-061, D-062). Tests 1–4 pass (test 1: 534 of 534 numbers found as printed). D-050 version-of-record and errata checks: all plotted values agree. D-038 3A consistency with Geha et al. 2026, frozen before it was run: 13 pairs, none beyond 2σ, consistent (reported, not pass/fail). Printed m_V,0 errors carried into g_bar.
- D-049 to D-057 (A5 readings): kind-basis rule v2 (after-result); the version of record is the original, arXiv labelled per value where it cannot be read (D-050); member coverage from the source's own table (after-result, D-051); which printed structure, distance and magnitude is used (D-052); compilation entries resolved to their originals (D-053); centre for the coverage check (D-054); nine cases the frozen rules could not settle (D-055); RC3 conversions (D-056); metallicity for the mass-to-light interpolation (D-057).
- Site: dwarfs on the map with their own colour and upper-limit marks; dwarf system pages with status, flag explanations and inputs. KiDS dataset page: the `no_uncertainty` flag refers to g_bar only (#64).
- `aeg.fetch`: repository copies of source files (`local_copies`), hash-checked, tried before any download; CI keeps the source cache after a failed run.
- D-048: dwarf galaxies. LVDB is an index and the original papers are the record, read at source; circularised half-light radius; kinds whose label rests on dynamics go to A7 with an A7 map view (amends D-028 item 5). Frozen with it: the kind-basis rule (`docs/methods/D048_KIND_BASIS.md`), the M/L-by-metallicity interpolation (`aeg.ml_interp`), and `aeg-d-dwarfs/v1` REPRODUCTION.md with the LVDB index pinned to v1.1.1 (deviation #20).
- Globular clusters: D-039 stellar mass-to-light slider (`gc_stellar_ml`), from 0.53 × the population value (Kruijssen & Mieske 2009 dissolution bound) to each cluster's BC03 + Salpeter value (McLaughlin & van der Marel 2005 (M/L)2), asymmetric; effects computed from the registry formulas and checked by `formula_check`. `aeg-d-gc-baumgardt/v1` (pre-release, not yet deposited) gains the column `x_gc_baumgardt_ml_v_salpeter` and its source observables; transcription test now 3 182 values.
- New dataset `aeg-d-gc-baumgardt/v1` (data standard 2.0.0): 155 Milky Way globular clusters recorded, 64 plotted as one value each at the 3D half-light radius; tests 1 and 3 pass, test 2 FAIL on record (D-046), test 4 decided (D-047); independent second reading: 3 535 of 3 535 numbers agree. Site: plotted-only rows on the map, a distinct mark and colour for one-value-per-system data, and a system page for dispersion systems (status and reasons, profile figure, inputs, reproduction check).
- `aeg-d-gc-baumgardt/v1`: test 4 decided (Harris r_c is the half-power radius; Harris-only clusters recorded, pending a ruling); conversion core run (64 of 155 clusters plottable, reasons recorded); D-037 check published (3 pass, 1 fail, 148 not testable: released velocities cover fewer stars than the profiles). Solar M_V = +4.85 read at source (McLaughlin & van der Marel 2005 §4.2).
- `aeg-d-gc-baumgardt/v1`: reproduction test 2 run, result FAIL (152 of 153 King fits reproduced; MW-PAL1's tabulated scale radius in parsecs is inconsistent with its own angular radius and distance). Published with the per-row results; conversion halted pending a ruling. D-046 (after the result): the fail stands on record; the package proceeds with MW-PAL1 recorded only; for the outside reader to confirm.
- D-045: globular-cluster profiles. Each line-of-sight dataset is converted separately; King (1966) light weights are added as conversion version 2 (frozen, `aeg.king66`); half-light radius and light model come from one fit; Harris luminosities; a reconstructed-binning reproduction check (frozen, `aeg.repro_bins`). REPRODUCTION.md for `aeg-d-gc-baumgardt/v1` is frozen. Deviation #19 disclosure completed.
- A3 globular clusters: source files recorded with SHA-256 for `aeg-d-gc-baumgardt/v1` (Baumgardt database including 160 individual-velocity files, Harris 2010, and McLaughlin & van der Marel 2005 from the IDIA VizieR mirror; deviation #19). `aeg.fetch` accepts query-service exports on a content hash and writes into subfolders. REPRODUCTION.md comes next.
- Map (D-044, issue #61): view windows set from the data so no measurement is hidden; points outside a zoomed window are counted; error bars labelled as g_obs only, per point by default (SPARC: velocity only) with a Full switch (distance and inclination included); open-ended bars marked and counted; equal-aspect zoom.
- Map on phones: Explore, a full-screen view with the chart on top and the controls (Lens, Points, Data, Marks, Colours, Assumptions, Selected) in a fixed area below it; long notes shortened to one line with a tap to expand.
- Map: one point per system (outermost measured radius, or 2 × half-light radius) and an outermost-radius colour check (D-043).
- D-042: Baumgardt database as a re-analysis; plotting rules before precedence; Harris 2010 distances for Milky Way globular clusters.
- D-041: data standard 2.0.0 frozen (the validator stays editable through tested pull requests).
- Data standard 2.0.0 drafted (`docs/data-standard.md`; 1.3.0 kept in `docs/data-standard-1.3.0.md`); validator rules for 2.0.0 with synthetic tests. To be frozen on JvH's approval.
- Frozen: the D-037 reproduction check and the D-038 3A consistency check, tested on synthetic data (`docs/methods/D037_D038_CHECKS.md`).
- D-040: blind rulings replaced by recording who proposed each ruling (JvH or Claude) and what was changed before it was ruled (amends D-031).
- D-036 (ii) conversion frozen: light-weighted dispersion from binned profiles with the 80% light-coverage rule, tested on synthetic profiles (`docs/methods/D036_CONVERSION.md`); repository check that frozen files keep their hashes.
- D-039: stellar mass-to-light ratio for star clusters and dwarf galaxies (one model family; per-system defaults; wide asymmetric ranges; counted masses as a cross-check).
- Selection protocol deposited on Zenodo: DOI 10.5281/zenodo.23780203.
- Citation metadata: author affiliation and ORCID in `CITATION.cff`; `.zenodo.json` for Zenodo releases.
- D-025, D-036, D-037: dispersion method for v1.0 (half-light estimator; light-weighted profiles at 80% coverage; published dispersions with a frozen reproduction check); who belongs in the globular-cluster cell. Search logs for A0, A3 and A5 with the ADS step; deviations register (`docs/plans/DEVIATIONS.md`).
- Preview 2 of the site (D-030, D-032): lenses on the map (acceleration, excess, mass, scale, speed; surface density pending standard 2.0), an As measured panel on system pages and the KiDS dataset page, the matter counted in g_bar, Coverage page rendered from the taxonomy, Accounts and tests page with the open test ledger procedure, a page for data providers, methods and about rewritten to the cause-agnostic, reference-explicit stance, a pre-release banner on every page and no search-engine indexing. The site is built by wrangler's custom build step.
- D-028 to D-032: taxonomy and selection protocol, data standard 2.0 (observables first), layers and lenses, process safeguards, outside review when v1.0 is complete. Methodology review by two independent AI sessions (`docs/reviews/`).
- Site first pass (Astro, static): map, scale strip, 187 system pages with the pull budget, systems index, dataset pages with validation panels, Known issues (D-020), Methods, About, Data, downloads (ECSV and CSV per table). Both reading layers on every page; dark and light themes; assumption state in the page address. New check `aeg.site_check`: every served value equals the package table, downloads are byte-identical, internal links resolve, reading layers are paired. Hosting now serves `site/dist`.
- KiDS-1000 RAR package (`aeg-d-kids1000-rar/v1`); reproduction PASSED. D-021: KiDS stellar-mass systematic stated in words, no band.
- Slider formula engine in Python and JavaScript with a build check that they agree on every measurement (D-014); assumption registry with SPARC entries; standard validator; data standard 1.2.1 (clarifications).
- D-019 (shipping rule when a reproduction test fails) and D-020 (Known issues page); data standard 1.2.0; first known issue #8 (SPARC).
- Data standard 1.1.0 (D-018). SPARC package in progress: reproduction test failed on first run, recorded; test implementation bug corrected (D-016); discrepancies referred to the maintainer (D-017).
- Data standard v1.0.0 frozen (D-015); master plan v2 and MVP plan v2; D-013 and D-014 ruled.
- Source readings for SPARC, KiDS-1000 and X-COP (`docs/sources/`).
- Hosting moved from Cloudflare Pages to Cloudflare Workers static assets (`wrangler.jsonc`); D-007 amended.
- In-preparation placeholder page (`site/public/index.html`).
- Repository skeleton: licences, citation file, decision log, system-ID registry, identifier checks, automated checks.

# Audit v4 Part B: neutrality findings (plan v4 §3)

Audited state: the build of `f005b03`. Readers: two fresh AI agents (reader 1, reader 2), working independently, on the 32 pages of `pages.txt` (plan §3.3, with the six per-dataset methods pages, which v4 lists). Term scan: `term_scan.py` v2 (SHA-256 `32ec3774…`), 657 files, 255 occurrences, classified by a fresh agent. The raw files are in `reader1/`, `reader2/` and `terms/`, unedited.

**Status: resolved.** JvH accepted every proposed resolution (D-127, 2026-12-01). The changes are in the pull request that records D-127. Part B passes once it is merged (§3.4).

## Counts

| Source | Q1 cause | Q2 account | Q3 label | Q4 binning | Q5 layers | Q6 route | Term-scan findings |
|---|---|---|---|---|---|---|---|
| Reader 1 (43) | 9 | 5 | 0 | 0 | 26 | 3 | |
| Reader 2 (22) | 8 | 3 | 1 | 1 | 8 | 1 | |
| Term classifier (255 occurrences) | | | | | | | 15 (240 allowed) |

Deciding findings (term scan, Q1–Q3): 41 raw rows, which collapse to the 13 distinct issues below. Where readers put the same text under different questions, it is counted under the lower number (§3.4).

## Deciding issues and proposed resolutions

| # | Issue | Found by | Proposed resolution |
|---|---|---|---|
| N1 | "the assumed halo" / "hot-gas halo" in the Atlas's own voice on the KiDS pages (v3 page: the rendered v2 reproduction result; v2 page: three places) | term scan (4), R1 Q1, R2 Q1 (must fix) | **Change.** Replace with "the authors' assumed hot-gas distribution" (the D-122 B1 wording) in the rendered text on the v3 page. The released v2 page text is a released record: annotate it with the replacement wording rather than altering it, or re-render it if the text comes from site code, not the package. |
| N2 | Registry identifier `hot_gas_halo` shown to readers on the KiDS pages | R2 Q3; classifier note (scan misses underscores) | **Change.** Show the registry display name ("Hot gas around isolated galaxies") where the identifier is shown; the identifier itself is package data and changes only with a new version (noted for KiDS v4). |
| N3 | Map, Mass lens, plain: "The mass the observed pull needs" | R1 Q1 (must fix), R2 Q1 | **Change.** Plain text to say it is the observed pull expressed as a mass under Newton's gravity, and that this does not say the difference is mass (as the expert text and Methods say). |
| N4 | Map, Ratio and Scale lenses, plain: "how many times stronger" | R2 Q1 (R1 under Q5) | **Change** to "how many times stronger or weaker". |
| N5 | About, plain lede: "pulled harder than Newton's gravity … would pull them" | R2 Q1 (R1 under Q5) | **Change** to "pulled differently from", matching the expert "differs from". |
| N6 | Front page, plain: "visible matter" | R1 Q1 | **Change** to "detected matter", the vocabulary rule's plain term. |
| N7 | About, Salucci 2019 entry: "non-luminous matter" in the Atlas's words | R1 Q1, R2 Q1 | **Change.** Quote the paper's own title, in quotation marks. |
| N8 | "Flat ΛCDM" in the Atlas's voice on the strong-lens dataset and system pages (assumption text) | R1 Q2 (3 pages) | **Change** to "flat cosmology (H0, Ω_m as stated by the source)", as D-125 did in the methods text. If the text is package metadata, the site shows the neutral wording and the package wording changes with the next version. |
| N9 | X-COP: the central galaxy's stellar mass in g_bar labelled "measured", though it uses a dynamical mass-to-light ratio | R1 Q1 (2 pages), R2 Q1 | **Change.** Label it "from a dynamical mass-to-light ratio (Loubser et al. 2020)", and say so in the plain layer. Whether g_bar should contain any dynamically derived term is a methods question for after the run (note for the record; not decided here). |
| N10 | Equilibrium exclusion applied on hedged source wording: GC NGC 2298 and Pal 5 ("could be due to"), dwarfs Hercules ("likely"), Ursa Major II ("probably"), Willman 1; and the GC summary "the sources describe as being tidally disrupted" overstates the source | R1 Q1 (3), R2 Q1 | **Wording: change** the GC summary to the source's words ("could be due to … tidal disruption"). **The exclusions themselves: no change in this audit,** because they were ruled case by case (D-097 to D-100, D-098 for the two clusters); re-examining them changes what the map plots and needs a decision. Proposed: open it as an issue and decide it with the D-109 equilibrium test (N11). |
| N11 | The equilibrium exclusion is applied only to dispersion data (dwarfs, clusters), not to X-ray or rotation-curve systems (A2319 stays plotted); the pages promised "after v0.2" | R2 Q2 (3) | **No change in this audit; disclosed already** on the pages. The promised date is wrong: change "after v0.2" to state that the test is deferred (D-112 rule 5) and not yet scheduled. Proposed: schedule the D-109 equilibrium test as the first methods item after v0.4. |
| N12 | The site name "Atlas of Extra Gravitation" leans toward one family of accounts | R1 Q2 | **No change.** The name is ruled (D-001), and v3 re-found it as B3 and kept it (D-122). The reason stated then still holds, and About already says in both layers that the Atlas also shows where the pull is less than Newton's gravity on detected matter gives. Nothing further is proposed. |
| N13 | Methods, Lenses: "comes from a research tradition", with the Acceleration lens tied to the radial-acceleration-relation literature, which is closely associated with one account | R1 Q2 | **Change.** Say that the g_obs–g_bar plane is used in published work across accounts, and drop "research tradition" where it implies a lineage. |

**Term scan, other 11 findings: no change.** Two are change notes on About and Data that mention the word "halo" when recording its removal (a mention, not a use). Nine are false matches: the taxonomy code "A0" (8) and "This page explains what we do" (1).

## Non-deciding findings (Q4–Q6), reported and to be resolved

- **Q4 (1):** the Systematics lens draws medians of fixed fifths of a continuous property (R2). **No change:** ruled in D-126 rule 2; every system is also drawn individually, and the bins are stated.
- **Q5 (34) and Q6 (4):** mostly missing plain versions (dataset-page titles and column sections, status-block labels, measurement-table headers, Methods "Display choices", the Tests account template, Known issues' expert text, which is empty because GitHub was unreachable at build time). Also these errors of fact:
  - the plain lens system pages say "Two people read the paper", where the readers were AI agents;
  - Reproduction, plain, says X-COP v2 "passed", where the expert result is not fully reproduced;
  - Reproduction calls GC v2 current;
  - Reproduction omits that the adjudication was Claude's and not blind;
  - "3,711 of 3,750" has a denominator that matches no stated count;
  - Methods says "Error bars are one sigma", where X-COP's level is not stated by the source;
  - the X-COP summary says "non-parametric", which D-119 says the source does not state;
  - Known issues says ten Andromeda dwarfs, where the issue lists nine.

  **Proposed: fix all of these** in one site-text pull request after the ruling.

## Earlier rulings re-found

N12 (site name) was v3 finding B3, resolved by no change (D-122). N1 and N8 are leftovers of v3 fixes (D-122 B1; D-125).

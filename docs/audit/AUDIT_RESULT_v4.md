# Audit v4: result (plan v4, D-125)

**Part A (re-derivation and provenance): pass.** All 220 sampled rows were verified. Both readers reproduced 219 of them from the original sources, in agreement with the Atlas. One row (Triangulum II) is a blocking method gap: the source prints two upper limits and the methods text does not say which is used. The Atlas value is right. The decision counts are 0 material discrepancies, 0 provenance failures and 1 blocking method gap, whose 95 % upper bound is 2.14 %, within the 2.5 % threshold. **Strict verdict: not pass** (one gap).

**Part B (neutrality): pass.** 13 deciding issues were found, and all are resolved: 11 by a change, 2 by no change with a stated reason (D-127, #276). **Strict verdict (version 2's rule, zero findings of any kind left unresolved): not pass.** Some findings under checklist questions 4 to 6 remain open (D-127 rule 7). The errors of fact among them are fixed.

The result is reported as observed and has not been re-scored. Every number below is read from the files in `docs/audit/run_v4/`.

## 1. Commits, seed and sample

- **Trigger commit:** `16689894ad171023b34ae550b0247b90e2577c1a`, "Audit plan v4 frozen (D-125) (#258)", 2026-11-27T17:50:37Z.
- **Audited commit:** `f005b03e8ae430f4c888def6ba72a8992f0864c5`, main at the start of the run. Between the trigger and the audited commit, no file under `docs/methods/` or `data/` changed, so the freeze of plan §1 held. The site changes merged in that interval were #264 to #267, #269 and #270 (interface, navigation, decision D-126, and the envelope and systematics lenses).
- **Seed:** NIST Randomness Beacon v2.0, chain 2, pulse **2044990**, `timeStamp` 2026-12-01T14:24:00.000Z. The `outputValue` begins `1343E308F85DB6BD`. The full value, the raw pulse and the pulse before it are in `run_v4/TRIGGER.md` and `run_v4/seed_pulse*.json`.
  - The beacon published nothing from 2026-11-26T18:08Z to 2026-12-01T14:24Z. Its first pulse after that gap came about 3 h 26 min before the 72 h fallback window closed, so the primary rule applied and drand was not used. Nothing was read from either source until after the window closed (17:50:37Z).
  - Pulse 2044989 is stamped 2026-11-26T18:08:00Z, so 2044990 is the earliest pulse at or after 2026-11-28T17:50:37Z. Its `statusCode` is 2, the beacon's flag for a pulse that follows a gap.
  - The hash-chain checks pass across the gap: the precommitment, and the link to the previous output. The pulse signature was not verified.
  - The seed record and the draw were merged together (#272), with the seed recorded first in `TRIGGER.md`.
- **Sample:** `sample_v4.py` was run on the audited commit (`run_v4/sample.csv`, SHA-256 `38e3d73c…`). The frame is 3,750 rows, as plan §2.1 gives, and 220 were drawn: SPARC 170, and X-COP, KiDS, lenses, GC and dwarfs 10 each. No replacement from the reserve was needed.
- **Part B pages:** `choose_pages_v4.py` (`run_v4/pages.csv`) chose two system pages per dataset; KiDS has none.

## 2. Part A

### 2.1 Packets, readings and comparison

- **Packets:** `build_packets_v3.py` (unchanged) with the plan's brief passed explicitly (`run_v4/BRIEF.md`; see deviation 1). One source file could not be fetched by the workspace: S111, van de Rydt et al. 1991, an ADS scan. JvH supplied it from his computer. It matched its recorded SHA-256 (`77fe063c…`, 848,052 bytes), as plan §2.5 allows. All 100 source files across both packet sets were then verified before any reader started.
- **Readers:** one fresh agent per dataset on each side, A and B, so 12 in all, each in its own randomly named folder.
- **Comparison** (`compare_v4.py`, frozen with the plan; `run_v4/comparison.csv`):

| Stratum | agree | reader disagreement | Atlas discrepancy | method incomplete | unreadable |
|---|---:|---:|---:|---:|---:|
| SPARC | 170 | 0 | 0 | 0 | 0 |
| X-COP | 10 | 0 | 0 | 0 | 0 |
| KiDS-1000 | 10 | 0 | 0 | 0 | 0 |
| Strong lenses | 10 | 0 | 0 | 0 | 0 |
| Globular clusters | 10 | 0 | 0 | 0 | 0 |
| Dwarfs | 9 | 0 | 0 | 1 (blocking) | 0 |
| **All** | **219** | 0 | 0 | **1** | 0 |

- **No reader disagreements,** so no third reader was needed. The X-COP precision artefact of v3 did not recur: plan v4 compares inputs within a relative 10⁻⁶.
- **The method gap, Triangulum II (m000058).** Kirby et al. 2017 (p. 6, Table 3, and §3.4) print two upper limits on σ_v: < 3.4 km s⁻¹ at 90 % and < 4.2 km s⁻¹ at 95 % confidence. The methods text says "An upper limit is used at its stated value" but not which level. Both readers independently left g_obs blank and recorded the gap. Both g_bar values agree with the Atlas.
  - Claude's adjudication (not blind): the Atlas row uses the 90 % limit, which the package records in `x_dwarfs_sigma_limit_level`, a column not in the packet. With 3.4 km s⁻¹ and the readers' own inputs, the method gives g_obs = 4.8705 × 10⁻¹¹ m s⁻², the Atlas value. So the value is right and the methods text is incomplete.
  - The gap is counted as blocking: the readers recorded it and gave no value (plan §2.8). It is never adjudicated away.

### 2.2 Provenance (`provenance_check_v3.py`, unchanged; `run_v4/provenance.csv`)

| Check | pass | n/a | fail |
|---|---:|---:|---:|
| 1 locator | 220 | | 0 |
| 2 record | 220 | | 0 |
| 3 hash | 220 | | 0 |
| 4 place | 180 | 40 | 0 |
| 5 units | 220 | | 0 |
| 6 found at the place given | 210 | 10 | 0 |

- **Late hash (plan §2.9):** S111 was used by one sampled row, Phoenix (m000050). Both readers found the input in the hashed file, so the row passes checks 3 and 6. One late-hash row is reported.
- **Review rows (118 SPARC rows), adjudicated by Claude, not blind; outcome: provenance confirmed.** Reader A marked Vbul "not at the locator" on rows of galaxies with no bulge, because no Vbul input is listed for them. The methods page says: "A row with no bulge has Vbul = 0, and no Vbul input is listed for it." A script checked all 118 rows against `MassModels_Lelli2016c.mrt`: Vbul = 0.00 in each, and reader A read 0.00 in each. Reader B listed no Vbul input for these rows.
- **Check 6 n/a:** the 10 KiDS rows.

### 2.3 Counts, bounds and verdict (`compare_v4.py verdict`; `run_v4/verdict_partA.json`)

| Decision count | Rows | One-sided 95 % upper bound | Threshold |
|---|---:|---:|---:|
| Material discrepancies | 0 | 1.35 % | 2.5 % |
| Provenance failures | 0 | 1.35 % | 2.5 % |
| Blocking method gaps | **1** | **2.14 %** | 2.5 % |

There were 0 non-blocking method gaps and 0 rows not verified. **Verdict: pass. Strict verdict: not pass.**

### 2.4 Cause and what follows (plan §2.10)

- **Cause:** the dwarf methods text gives no rule for choosing a confidence level when a source prints an upper limit at more than one level. The package records the level used on each row. Across the 7 upper-limit rows in dwarfs v3, the levels recorded are 95 % (3), 90 % (2), a 90th percentile (1), and a 1σ upper error where no limit is stated (1, D-062).
- **Still to do (exploratory, with the correction):**
  - check each of those sources for limits printed at more than one level;
  - state the rule in the methods text;
  - fix the gap in the dwarfs methods text.

  The methods-text change needs JvH's ruling. Under plan §2.10, a change to released package data, if any is needed, is a new package version. None is expected, because the value is right.

## 3. Part B

### 3.1 Term scan

`term_scan.py` (v2, unchanged, SHA-256 `32ec3774…`) on the build of the audited commit found 255 matches. A fresh classifier marked 240 allowed and 15 findings:
- 4 were "halo" in Atlas wording on the KiDS pages (v3: 1, v2: 3);
- 2 were change notes that mention the word;
- 9 were false matches (the kind code "A0", and "explains" as an ordinary verb).

The classifier also noted the registry identifier `hot_gas_halo`, which the scan cannot match because of its underscores.

### 3.2 Reader review

Two fresh readers each read the 32 pages of plan §3.3, which include the six per-dataset methods pages. Reader 1 logged 43 findings and reader 2 logged 22.

| | Q1 cause | Q2 account | Q3 label | Q4 binning | Q5 layers | Q6 route |
|---|---:|---:|---:|---:|---:|---:|
| Reader 1 | 9 | 5 | 0 | 0 | 26 | 3 |
| Reader 2 | 8 | 3 | 1 | 1 | 8 | 1 |

Merged with the term scan, the deciding findings (questions 1 to 3 and the scan) collapse to 13 distinct issues (`run_v4/partB/neutrality_v4.md`), resolved under D-127 (#276):

| # | Issue | Resolution |
|---|---|---|
| N1 | "halo" in KiDS wording, including the rendered reproduction record | Change: corrected wording shown, listed on the dataset page; the released files change at re-issue |
| N2 | `hot_gas_halo` identifier shown | Change: not shown on pages; the identifier changes at re-issue |
| N3 | Mass lens, plain: the pull "needs" a mass | Change |
| N4 | Ratio and Scale lenses, plain: "how many times stronger" | Change: "stronger or weaker" |
| N5 | About, plain: "pulled harder" | Change: "pulled differently from" |
| N6 | Front page, plain: "visible matter" | Change: "detected matter" |
| N7 | About: Salucci 2019 paraphrased as "non-luminous matter" | Change: the paper's title, quoted |
| N8 | "flat ΛCDM" in the strong-lens assumption | Change: "flat cosmology" |
| N9 | X-COP: the central galaxy's stellar mass labelled "measured", though it uses a dynamical mass-to-light ratio | Change, in both layers |
| N10 | Equilibrium exclusions on hedged source wording; the GC summary overstated its source | Change of wording (the source's "could be due to"); the exclusions stay as ruled (D-097 to D-100), to be decided with N11 |
| N11 | The equilibrium rule applies to dispersion data only | No change, already disclosed; the stale "after v0.2" corrected, and the test scheduled first after v0.4 |
| N12 | Site name | No change, with reason (D-001; D-122 B3) |
| N13 | Methods: lenses tied to "research traditions" | Change |

These errors of fact found under questions 4 to 6 are also fixed:
- "Two people read the paper" on the lens pages, where the readers were AI agents;
- the X-COP v2 plain result said "passed";
- GC v2 was called current;
- the plain audit paragraph omitted that the adjudication was Claude's and not blind;
- the Reproduction denominator was unexplained;
- the error-bar level was stated for X-COP, whose source does not state it;
- the X-COP summary said "non-parametric" (D-119).

The other question 4 to 6 findings are open and listed in D-127 rule 7, mostly missing plain versions. The Systematics lens's binning (Q4) stays as ruled in D-126.

After the changes, the term scan on the new build finds no "halo" on the KiDS pages and no `hot_gas_halo` on any page.

**Verdict: pass** (no deciding finding left unresolved). **Strict verdict: not pass.**

## 4. Disclosures and deviations

- **Readers and adjudicator.** Every reader was a fresh AI agent (Claude), told to use only its own folder. Claude built the packets, ran the tools and adjudicated, not blind. JvH supplied one source file (S111), ruled on the Part B resolutions (D-127), and authorised Claude to merge the audit's record PRs (D-120).
- **Deviations** (`run_v4/DEVIATIONS.md`):
  1. Audit v3's brief differed from its plan by one word ("measurements" for "one measurement"). This is a finding about v3, found while preparing v4. v4 used the plan's exact text.
  2. Two Part A readers (X-COP B, dwarfs B) wrote scratch files outside their folders and deleted them. Neither read anything outside its packet.
  3. `comparison.csv` was copied, unchanged, from the readings folder to the run folder, as in v3.
  4. Packets were copied into randomly named reader folders, byte-identical to the built packets.
  5. The Part B term classifier wrote a helper script outside its folder.
  6. The Part B briefs are v3's, with the plan reference and the isolation paths updated.
- **The seed task** was started by hand at 17:38:55Z, ahead of its 17:55Z slot. Nothing was read before the window closed.

## 5. Reader notes for follow-up (not counted)

From the readers' `gaps.md` files:
- the strong-lens stellar mass `MChaBC2` is printed as a whole number of 10¹⁰ M☉, so where it is a single digit the stellar part of g_bar is known to about ±50 %;
- for Pisces II the locator names no column for the distance modulus, and both readers used Sand et al. 2012's "Adopted" value.

These are inputs to the next revision of the methods text.

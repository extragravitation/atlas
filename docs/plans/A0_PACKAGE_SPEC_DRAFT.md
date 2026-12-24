# Solar System limit (cell A0·orbits): package specification

**Status: draft for JvH's ruling, 2026-12-23. Not frozen. Nothing built.** Written by Claude (AI). Once ruled, this file and the reproduction test in §7 are frozen by hash before any conversion code is run.

**Rulings it rests on:** D-013, D-028 item 6 (a limit, not a point), D-036 item 3 (default = bounds printed as accelerations with a stated confidence level, shown as published, with GM☉ and distances from cited sources), D-038 5B and 5C. Search and screening: `docs/sources/search-log-A0.md` (2026-10-29). No new search was run for this draft, so the protocol's search window is not engaged.

**What was read for it (2026-12-23):** the search log; the data standard 2.5.1; and, for conventions only, the arXiv versions of the two default sources (arxiv.org/pdf/astro-ph/0606197 and arxiv.org/pdf/0705.3408; stored copies, one AI reader). The bound values were already printed in the search log; none was re-read or used here.

## 1. What the package holds

One system, the Solar System, `taxonomy_kind = A0`, `method_class = ephemeris`, `measured_quantity = delta_g`. The data standard already carries these (2.0.0): no change to the standard is needed.

| Role | Source | Bound | Level stated |
|---|---|---|---|
| **Default** | R1: Sereno & Jetzer 2006, MNRAS 371, 626 | Constant radial extra acceleration at each planet's orbit: Table 1 (from perihelion corrections) and Table 2 (from mean-motion uncertainties); EPM2004 | "2-σ" |
| **Default** | R3: Wallin, Dixon & Page 2007, ApJ 666, 1296 | Constant radial extra acceleration at 20 to 100 au, from orbit fits to 24 trans-Neptunian objects with DE405 | 1σ, bootstrap |
| Recorded, not plotted | R2, R4, R32, R37, and R5 if its venue is confirmed | Printed as accelerations, no confidence level stated | none |
| Named, not in this version | the bounds on extra mass, precession and a single distant body, and the model-specific ones (search log §3b to §3d, §7, §8) | need an assumed form, or are tied to one account | — |

## 2. What the reading found (each needs a ruling or a further reading)

- **F1. R1's sign convention is not stated, and the preprint is internally inconsistent.** One passage implies positive is outward; its equation (13) implies the opposite. The version of record has not been read. The standard stores `delta_g` signed, "as the source gives it".
- **F2. R1 prints intervals without central values** (for example "lower ≲ δA_R ≲ upper"). The standard has `upper` and `lower` limits, each with a value and no error columns. A midpoint with error bars would be a number the source does not print.
- **F3. R1's tables give no orbit sizes and no GM☉.** D-036 already rules "GM☉ and distances from cited sources"; the sources must be named before the freeze.
- **F4. R1's statement for 20 to 30 au** is called "inferred" from the orbits of Uranus and Neptune, with no confidence level attached to that statement itself.
- **F5. R1's Table 2 errors** are described by the source as formal and possibly underestimated, and it says the outer-planet bounds should be increased, without doing so. The table lists Mercury to Pluto; the search log copied only Earth and Mars, and the outer rows were garbled in the copy read.
- **F6. R1's Table 1 rests on "supplementary" perihelion advances.** A later review (R26: Fienga & Minazzoli, arXiv 2303.01821) cautions against reading such advances outside the framework used to build the ephemeris. Its relevant section has not been read (search log, open question 4).
- **F7. R3 models a step:** zero extra acceleration inside 20 au and a constant beyond. It states that a positive value points away from the Sun, and gives a value with a 1σ error. Its range is "20 to 100 AUs".
- **F8. Both default sources date from 2006 to 2007** and rest on ephemerides of 2004 to 2005. The search found no later model-independent bound with a stated level.

## 3. Proposed rules (for ruling)

- **P1. Rows as printed, no invented centres.** Each printed one-sided bound is one row with `limit = upper` or `lower`. A two-sided interval is two rows. R3, which prints a value with an error, is one row with `limit = none` and its error. `err_level` is 0.954 for R1 and 0.683 for R3.
- **P2. Sign.** `delta_g` is stored with the source's sign, and the convention is written in `method`. R1's convention is settled at the version of record by two readers. If it cannot be settled, R1's rows are stored as bounds on the magnitude (the larger of the two printed ends), flagged, and the page says why. **Recommended.** The alternative is to write to the authors first.
- **P3. The baryonic side.** `g_bar = GM☉ / a²`, the Sun alone, as D-036 words it. Proposed sources, **each to be read before the freeze**: GM☉ from IAU 2015 Resolution B3 (the nominal solar mass parameter); each planet's semi-major axis from the ephemeris the bound rests on if its paper prints one, otherwise from JPL's published approximate elements for the planets. The pull of interior planets is left out and stated; it moves only where a row sits along the g_bar axis, not the bound.
- **P4. Range bounds.** R3 is stored over its stated range with `g_bar_bin_lo` and `g_bar_bin_hi` at 100 and 20 au, and drawn as a segment.
- **P5. R1's 20 to 30 au statement** is recorded, not plotted (no level attached to it). **Recommended**, as the stricter reading of D-036. The alternative reads the paper's general "2-σ" as covering it.
- **P6. R1's Table 2** is included as printed, all rows, with the source's own caution quoted in `notes` and as a known issue. Tables 1 and 2 are two methods on the same ephemeris; both are shown, neither is preferred, and the page says they are not independent.
- **P7. The review's caution (F6)** is read in full before the freeze. If it says such advances cannot be read as bounds at all, Table 1's rows become recorded, not plotted, and that is put to JvH before conversion.
- **P8. Recorded rows** (no stated level) carry `plotted = false` with the reason, and stay visible on the system page.
- **P9. Scope of version 1:** acceleration bounds only. Bounds on extra mass, precession and distant bodies are listed by name with their reasons and left for a later version.
- **P10. Dating.** The page states the ephemeris and year behind each bound, and that no later bound of this kind was found by the logged search.

## 3a. As changed by D-133 and D-134 (2026-12-23)

- **Default:** Wallin, Dixon & Page 2007 only, subject to its version of record and the second reading.
- **Recorded, not plotted:** Sereno & Jetzer 2006, Tables 1 and 2 and its 20 to 30 au statement; the bounds with no stated confidence level, including the direct refits of Fienga et al.
- **P5 and P7 are ruled** (D-133). **P6 is superseded** by D-134 rule 1. **P2** still applies to the recorded rows of Sereno & Jetzer. P1, P3, P4 and P8 to P10 remain proposals.
- §1's table and §8 are to be rewritten to match before the freeze. The row count is unchanged; the plotted rows fall to one.

## 4. How it is shown (needs site work; the map has no limit view for this yet)

- On the acceleration map, a bound sits on the one-to-one line: the extra acceleration allowed is many orders smaller than `g_bar`, so the bracket has no visible height. Each bound is drawn with a limit mark, never as a measured point (D-028 item 6).
- The informative view is the ratio: the bound on `|g_obs/g_bar − 1|` at each `g_bar`, computed from the stored columns. This is the view to build.
- Hover and the system page give the source, the level, the ephemeris and its year, and the sign convention.

## 5. Terms

Printed values in copyrighted journal papers, quoted as facts with citation; no file is redistributed. Each version of record and its licence line is read and recorded before the freeze (MNRAS needs JvH's browser).

## 6. Steps after ruling

1. Read at the version of record, two independent readers, to a committed brief: R1 (sign, both tables in full, the 20 to 30 au sentence), R3, the review's caution, and the sources in P3.
2. Freeze this file and §7 by hash.
3. Conversion, run once against the frozen test. Anything that would change whether a row is plotted comes to JvH first.
4. The ratio view and the system page; rendered pages checked on desktop and phone.
5. Audit rows added to the next audit sample.

## 7. Reproduction test (frozen with this file)

1. Every bound in the package equals the value printed in its source, as recorded identically by both readers. Rows covered: all rows of R1 Tables 1 and 2, R1's 20 to 30 au statement, R3's stated value and error, and each recorded bound in §1.
2. No row carries a central value the source does not print; every `limit` row has empty error columns (standard §10 rule 5).
3. `g_bar` for each row is reproduced by an independent calculation from the cited GM☉ and semi-major axis to one part in 10⁶.
4. Unit conversions are exact powers of ten (cm s⁻² to m s⁻²) or the IAU astronomical unit in metres; each is checked.
5. Every row's sign follows the convention recorded for its source; a source whose convention is unsettled has magnitude rows only, flagged.
6. Every plotted row has a stated confidence level; every row without one has `plotted = false`.
7. Source and table hashes match `checksums.sha256`.

A failure is published as a failure. Nothing is re-scored after the result is seen.

## 8. What this will and will not add

Roughly twenty to thirty rows (the exact count is fixed by the reading), in a kind that is now empty. It fixes the high-acceleration end of the Atlas with a published limit. It adds no point that visibly leaves the one-to-one line, and its two default sources are old. Both facts are stated on the page.

# The equilibrium test for every equilibrium-based method (D-109 rule 3)

**Status: draft for JvH's ruling, 2026-12-22. Not frozen.** Written by Claude (AI) before any source is read for it. Nothing here has been applied. Once ruled, it is frozen by hash (`data/frozen/`) before the first reading, as D-109 rule 3 requires.

**What was looked at to write it:** the decision log (D-025, D-097 to D-100, D-109, D-127), the SPARC and X-COP methods pages, the X-COP and SPARC source lists, and SPARC v3's `REPRODUCTION.md`. **Not looked at:** any measurement value, any system's place on the map, how many systems carry any flag, or any source text beyond the two quotations already in the decision log. Not fully blind: the Atlas's values are public on the site.

## 1. What the test is for

Some of the Atlas's observed accelerations hold only if the system is in equilibrium. D-097, D-099 and D-100 gave dwarf galaxies and globular clusters a written test for what a source says about that. D-109 rule 3 extends the same test to the other equilibrium-based methods, so that one rule, not one case (A2319), decides.

The test reads **what the source says about the system**. The Atlas makes no judgement of its own about any system's state.

## 2. Which methods it covers

| Method | Atlas datasets | Equilibrium assumption | Covered |
|---|---|---|---|
| Random motions (dispersion estimator) | globular clusters, dwarfs | dynamical equilibrium | Already, by D-097 to D-100. Unchanged |
| Hot gas (hydrostatic mass) | X-COP | hydrostatic equilibrium | **Added here** |
| Rotation curves | SPARC | gas or stars on circular orbits in a steady potential | **Added here** |
| Circular-velocity curves from the Jeans equation | the Milky Way entry (D-129), if built | steady state, axisymmetry | **Added here** |
| Lensing | KiDS-1000, strong lenses | none | Not covered. Stated on Methods |

## 3. The test

Unchanged from D-099 rule 4 and D-100, with the list of states extended per method.

1. **Classes.** Each statement is a **finding**, a **possibility** or **neither**.
2. **Possibility hedges** (D-100 rule 2): "may", "might", "could", "possibly", "perhaps", "potentially", "tentative", "hints", "possible".
3. **Finding wording:** any other statement or conclusion that the system is in a listed state, including "likely", "probably", "suggest", "support", "favour", "appears", "evidence for", "consistent with".
4. **About the system itself** (D-100 rule 3), not about a class it belongs to.
5. **Several statements:** any finding in any source that counts makes the system a finding.
6. **Consequence, the same for every method** (D-097):
   - finding: recorded, not plotted, in the exclusion register with the quotation;
   - possibility: plotted, with the quotation in `notes`;
   - neither: plotted.

   Excluded systems stay visible on their own pages with their values, the quotation and the reason.

## 4. The closed lists of states

| Method | States (a finding or possibility must name one) | "Neither" when mentioned on their own |
|---|---|---|
| Random motions | As D-100 rule 1. Unchanged | As D-100 rule 1 |
| Hot gas | not in, out of, or a breakdown of hydrostatic equilibrium; the hydrostatic mass of this system stated to be unreliable or invalid; an ongoing merger of this system stated to invalidate or bias its hydrostatic mass | disturbed or irregular morphology; non-cool-core or cool-core class; substructure; sloshing; cold fronts; shocks; radio haloes or relics; a merger or merger history mentioned without a statement about the hydrostatic mass; a measured non-thermal pressure fraction; a hydrostatic bias stated for clusters in general |
| Rotation curves, and Jeans circular-velocity curves | not in equilibrium, or out of equilibrium; the rotation curve of this system stated not to trace the circular velocity, or to be unreliable or unsuitable for dynamical use, because of non-circular motions, asymmetry, a warp, an interaction or a merger | a warp, bar, spiral arms, lopsidedness, asymmetry, non-circular motions or an interaction mentioned without such a statement about the curve; an uncertain inclination or distance; low resolution; a corrected asymmetric drift or beam smearing |

A measured non-thermal pressure fraction is a number, kept as a property of the system (project rule: continuous properties stay continuous). It is not a state. The source's own words about what it implies are what the test reads.

## 5. Which sources count

Following D-097 rule 3 and D-099 rule 2: **the sources the Atlas takes the observed side from**, and their own notes on each system.

- **X-COP:** the package's sources S1 to S7, and the papers they name as the origin of each cluster's hydrostatic profile (to be listed in the readers' brief, from the package's locators).
- **SPARC:** Lelli, McGaugh & Schombert 2016 and its released tables and notes. The original rotation-curve papers behind the compilation are not read, as the papers behind Harris (2010) were not (D-099 rule 2). The page says so.
- **Milky Way:** each curve's own paper.

## 6. Choices that need JvH's ruling before the freeze

- **E1. Is the hot-gas list right?** It is drawn so that the one case already ruled, A2319 ("clear evidence of a breakdown of hydrostatic equilibrium", Ghirardini et al. 2018), is a finding by rule, not by exception. The line it draws: a merger or a disturbed shape alone is "neither"; a statement that the hydrostatic mass itself fails is a state. A wider list (any "merging" or "disturbed" label) would exclude by a class label, which D-100 rule 3 was written to avoid. **Recommended: as drafted.**
- **E2. Does a source's per-system flag count as a statement?** SPARC assigns each galaxy a quality flag. If its published definition names a listed state, the flag is the source's own statement about that galaxy. SPARC v1 to v3 were built under the rule "The quality flag Q is carried as data and is never used to hide rows". Options: (a) a per-system flag whose published definition names a listed state is a finding; (b) only prose about the system counts, and flags stay data. Under (a) SPARC changes at its next version and every released version stays as it is; under (b) the test treats a source's sentence and a source's flag differently. **Recommended: (a)**, because it is what "the source's own statement about the system" means, and it is the same standard A2319 is held to. The definition is read at source by both readers before it is applied, and the number of systems affected is not looked at before the ruling.
- **E3. Known findings by ruling.** A2319 only. No rotation-curve system is named in advance.
- **E4. When an exclusion takes effect.** At each dataset's next version (X-COP v4, SPARC v4), never by editing a released package. The site's "systematics" lens then reports how each pattern moves with the excluded systems in and out, computed from the data.
- **E5. Order.** X-COP first, then SPARC (D-109 rule 3), then the Milky Way sources if that entry is built.

## 7. How it is applied

1. This file is ruled, then frozen by hash. The readers' brief is written and committed before any source is opened (as `docs/audit/run_v2/partA/BRIEF_COMMON.md` was).
2. Two independent readers (AI agents, disclosed) record, for each system and each source that counts: the quotation, its location, the state named, the hedge if any, and the class. Readers are not shown any Atlas value.
3. A script compares the two readings. Disagreements are adjudicated at source, and the adjudication is recorded as not blind.
4. Any system whose class would change whether it is plotted comes to JvH before the conversion run. Nothing is re-scored after the result is seen.
5. The result is published whether or not it is convenient: the classes, the quotations, and the effect on each pattern.

## 8. What this does not do

- It does not test whether a system is in equilibrium. It records what its sources say.
- It cannot see a state no source states. A system out of equilibrium that nobody has written about stays plotted.
- It treats sources unevenly where the literature is uneven: a well-studied system has more papers in which a finding can appear. The page says so.

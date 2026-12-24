# Reading A (Claude, AI): Solar System limit sources, 2026-12-23

To the brief `docs/sources/reading-brief-A0-2026-12-23.md`, committed before this reading. One reader, through a fetch tool that answers questions about stored copies of pages and reads long pages in parts. No file hashes. Reader B has not been run. Nothing was converted.

## What could and could not be reached

| Source | Read at | Result |
|---|---|---|
| R1 Sereno & Jetzer 2006 | doc.rero.ch/record/302492 | **Version of record not reached.** The repository record confirms MNRAS 2006, 371(2), 626–632 and holds the abstract only. OUP is not reachable from the workspace. Questions 1 and 2 of the brief are **unanswered**; they need JvH's browser. |
| R3 Wallin, Dixon & Page 2007 | iopscience.iop.org/article/10.1086/520528 | **Abstract only.** Confirms ApJ 666(2), 1296, 2007; "© 2007. The American Astronomical Society. All rights reserved." The full text did not load. The conventions read on 2026-12-23 are from arXiv:0705.3408v1, which is marked "Submitted to the ApJ" and may differ from the printed paper. Question 3 is **unanswered at the version of record**. |
| R26 Fienga & Minazzoli | arxiv.org/pdf/2303.01821, characters 0 to 300,000 of 306,670 | Read, see below. Journal reference not shown on the copy. |
| IAU 2015 Resolution B3 | pas.rochester.edu/~emamajek/IAU/IAUres_B3.pdf; arxiv.org/pdf/1605.09788 (Prša et al. 2016, AJ 152, 41); iau.org copy | Prints the nominal solar mass parameter, (GM)☉ = 1.327 124 4 × 10²⁰ m³ s⁻², defined as exact. Licence not read. |
| JPL approximate elements | ssd.jpl.nasa.gov/planets/approx_pos.html (search-result view only) | The page gives each planet's semi-major axis in au with a rate per century. It states that the elements "are not intended to represent any sort of mean" and are not valid outside the interval they were fitted over. Values and terms of use **not read**. |
| Pitjeva 2005 (EPM2004) | — | Not read. |

## Question 4: what the review says about supplementary perihelion advances

- **Abstract and §1:** the review sets out to discuss "misinterpreted measurements of the advance of perihelia", and says such results "have to be considered with a lot of caution".
- **§2.2:** the data used to build an ephemeris "are not independent from the framework used for describing gravity".
- **§4.4:** bounds taken from published perihelion advances cannot account for correlations with the other fitted parameters.
- **§5.2:** reading a supplementary advance of perihelion or node directly as a departure from general relativity is "strongly discouraged".
- **§5.3:** bounds built on the uncertainties of derived quantities, which the review says is what "most of the bounds in the literature" do, are "not trustworthy in general". No exception for careful use is given.
- **§5.4, §6.1:** the recommended route is to refit the ephemeris with the extra term included and compare residuals.
- **Named in this connection:** Pitjeva & Pitjev 2013 as the main dark-matter example; Iorio among works that did not re-adjust initial conditions. EPM2004 is not discussed in §5. Sereno & Jetzer is cited in §4.7, in a context not read.

**Reader A's classification under D-133 rule 3:** the review says such advances should not be read as bounds. R1's Table 1 rests on EPM2004 supplementary perihelion advances. **Rule 3 is triggered: those rows become recorded, not plotted, and this is put to JvH before any conversion.**

## Questions this raises, for JvH

- **Q-A.** R1's Table 2 rests on the formal uncertainties of EPM2004 mean motions and semi-major axes. That is also a bound built on the uncertainty of a derived quantity, which §5.3 calls untrustworthy in general. D-133 rule 3 names perihelion advances only. Does Table 2 follow Table 1?
- **Q-B.** If both tables go, the only default is R3: one value over 20 to 100 au. R3 refits each object's orbit with the extra term included, which is the kind of test the review recommends, though with the planets held to DE405.
- **Q-C.** The bounds that most nearly meet the review's standard are direct refits by an ephemeris team (R4 and R5, Fienga et al.). D-036 keeps them out of the default because they state a residual criterion and no confidence level. Whether D-036's rule should admit a stated residual criterion, labelled as such, is JvH's call.

**Limits of this reading.** The review is by one ephemeris team and was read at its preprint. It is one authoritative view, not a consensus statement. Reader B and the versions of record are still needed.

## Addendum, 2026-12-24: R3 and R1 at the version of record

Read in JvH's Chrome, through the Claude in Chrome extension (the workspace cannot reach either journal). Same reader A. Page text as extracted, with tables and equations that are rendered as images read from screenshots. No file was downloaded and no hash taken. The ADS record page showed a "confirm you are human" check and was not used.

### R3: Wallin, Dixon & Page 2007

- **Read at:** iopscience.iop.org/article/10.1086/520528/fulltext/70910.text.html (full text). "The Astrophysical Journal, 666:1296-1302, 2007 September 10"; "© 2007. The American Astronomical Society. All rights reserved." Received 2006 November 27; accepted 2007 May 21.
- **Definition (§2.2):** "we add an additional term to the gravitational acceleration from the Sun"; "a radially directed force of arbitrary strength"; the term is constant beyond about 20 au ("only one object in our sample ever goes inside the 20 AU cutoff"). **Equation (1) is an image and was not legible in the text; its symbols were lost in extraction.**
- **Result, as printed (§4):** "a = 8.7 × 10-9 ± 1.6 × 10-8 cm s-2 directed outward from the Sun for objects at heliocentric distances of 20–100 AU", consistent with zero at the 1σ limit (the σ was lost in extraction; the figure captions say "one standard deviation").
- **In Pioneer units (§3):** "0.10 ± 0.16 times the Pioneer acceleration", from the bootstrapped residuals, with the unit "8.74 × 10-8 cm s-2". The other variant, bootstrapping the observations, gives "-0.23 ± 0.28"; the authors hold the residuals variant "more reliable".
- **Error:** standard deviation over 100 bootstrap runs per object; combined by inverse-variance weighting, "assuming fitting to a single value for all the objects".
- **Data:** 24 objects, "a combined total of 562 years of observations", Minor Planet Center astrometry, OrbFit 3.3 modified, JPL DE405.
- **Stated against the Pioneer value:** "inconsistent with the Pioneer anomaly at the 5 level" (σ lost in extraction).
- **Authors' caveats:** the model "is not physically realistic"; a trend with position or orbit would be seen only "with an amplitude much greater than the Pioneer effect"; the two bootstrap variants are a cross-check, "albeit a weak one".
- **Agreement with the search log (row R3):** the printed value, error, direction, range and level match.

### R1: Sereno & Jetzer 2006

- **Read at:** academic.oup.com/mnras/article/371/2/626/1030582 (doi 10.1111/j.1365-2966.2006.10670.x, from the arXiv listing). "© 2006 The Authors. Journal compilation © 2006 RAS".
- **Sign convention. Not stated in words. Implied positive outward, with one printed inconsistency that the journal version keeps.**
  - §3.1 defines the dark-matter case as δA_R = −(4πG_N ρ_DM/3) r: matter pulling inward is negative.
  - Equation (13), first line: ω²r = G_N M/r² − δA_r: a positive value reduces the inward pull.
  - The sentence after equation (13) prints M_eff = M(1 + δA_r/A_N), which is the opposite sign to equation (13).
  - Equation (9): ⟨ω̇_p⟩ = [(1 − e²)^½ / (n a)] δA_R.
- **Table 1** ("2σ constraints from extraprecession of the inner planets"), δA_R in m s⁻², read from a zoomed screenshot: Mercury −1 × 10⁻¹² ≲ δA_R ≲ 5 × 10⁻¹³; Venus −4 × 10⁻¹² ≲ δA_R ≲ 6 × 10⁻¹¹; Earth −5 × 10⁻¹⁴ ≲ δA_R ≲ 3 × 10⁻¹⁴; Mars −3 × 10⁻¹⁴ ≲ δA_R ≲ 4 × 10⁻¹⁴. These match the search log.
- **Table 2** ("2σ upper bounds from anomalous mean motion"). **The column is headed |δA_R|: these are bounds on the magnitude.** Mercury ≲ 4 × 10⁻¹³; Venus ≲ 2 × 10⁻¹³; Earth ≲ 3 × 10⁻¹⁴; Mars ≲ 4 × 10⁻¹⁴; Jupiter ≲ 1 × 10⁻¹²; Saturn ≲ 1 × 10⁻¹²; Uranus ≲ 1 × 10⁻¹²; Neptune ≲ 4 × 10⁻¹²; Pluto ≲ 1 × 10⁻¹¹ (m s⁻²). Earth and Mars match the search log, which copied only those two. Rows from Uranus down were read from the extracted text, not from a screenshot.
- **The 20 to 30 au sentence (§4):** "Assuming δA_r being constant, it would be ≲5 × 10−12 m s−2 in the range 20–30 au, as can be inferred from Uranus and Neptune orbits". No level is attached to it.
- **Cautions (§4):** "Errors in Table 2 are formal and could be underestimated"; "Bounds from outer planets reported in Table 2 should be increased accordingly."
- **Inputs:** EPM2004 (Pitjeva 2005a); extraprecession rates and semi-major-axis uncertainties from Pitjeva 2005b.
- **Neither table prints a semi-major axis or a solar mass value.**

### Reader A's view on D-133 rule 1 (sign), for reader B and JvH

The convention is not stated, but two of the paper's own defining expressions give positive outward and the third contradicts them. Table 2 is on the magnitude and needs no sign. For Table 1, either store it as signed with "positive outward, implied by §3.1 and equation (13); not stated by the source" in `method`, or fall back to magnitudes as the rule provides. Since all of R1's rows are now recorded, not plotted (D-133, D-134), nothing on the map depends on it.

# Solar System limit: comparison of readings A and B, 2026-12-24

Reading A: `reading-A0-readerA-2026-12-23.md` (Claude, in the main session). Reading B: `reading-A0-readerB-2026-12-24.md` (a separate AI reader, given the questions of the brief and none of reading A, the search log or the repository). Compared by Claude, who wrote reading A, so **the comparison is not blind**. One item was adjudicated at source, as noted.

## Agreed by both readers

- **Wallin, Dixon & Page 2007:** journal line, dates and copyright; the result "0.10 ± 0.16 times the Pioneer acceleration" (1σ) and, in the conclusions, 8.7 × 10⁻⁹ ± 1.6 × 10⁻⁸ cm s⁻² "directed outward from the Sun" for 20 to 100 au; the Pioneer unit 8.74 × 10⁻⁸ cm s⁻²; the error as the standard deviation of 100 bootstrap runs per object, combined by inverse-variance weighting; the other bootstrap variant (−0.23 ± 0.28) and the authors' preference; 24 objects, 562 years, Minor Planet Center astrometry, OrbFit 3.3, DE405; the authors' caveats.
- **Sereno & Jetzer 2006:** copyright line; no sign convention stated in words; Table 1, every bound; Table 2, the |δA_R| heading and all nine bounds; the 20 to 30 au sentence, with no level attached to the sentence itself; the authors' cautions; inputs from Pitjeva 2005a and 2005b; no semi-major axis or solar mass value printed.
- **IAU 2015 Resolution B3:** (GM)☉ = 1.327 124 4 × 10²⁰ m³ s⁻², exact by definition.

No printed bound differs between the two readings.

## Where reading B adds to or corrects reading A

1. **Wallin et al., equation (1): a sign inconsistency in the default source.** Reading A could not read the equation. Reading B transcribed it, and **Claude then confirmed it at source from a screenshot (adjudicated, 2026-12-24):** g_eff = −(G M☉/R² + κ) r̂, with κ = ε beyond 20 au. As printed, a positive ε points **towards** the Sun. The results are given in units in which "an acceleration of one … would be expected if the Pioneer anomaly was affecting the orbits", and the Pioneer acceleration is "directed toward the Sun"; the result is +0.10. The conclusions then state the same number as "directed outward from the Sun". The equation and the unit convention say sunward; the sentence says outward. The source does not resolve this. Reading A's statement that this source's sign was clear is **withdrawn**.
2. **Sereno & Jetzer: reading A's "printed inconsistency" is not established.** Reading B points out that A_N is never defined in words. If A_N is the signed Newtonian acceleration (negative when positive means outward), M_eff = M(1 + δA_r/A_N) agrees with equation (13). On that reading every expression in the paper is consistent with positive outward. The convention is still implied, not stated.
3. **Wallin et al.:** the significance against the Pioneer value is printed "∼5σ"; the symbol in the conclusions is δa. Tables 1 and 2 of the paper (per object) were opened by neither reader.
4. **Sereno & Jetzer, Table 1:** the Earth extraprecession cell prints "− .2(4) × 10⁻⁵" with no leading digit. It is an input, not a bound.
5. **The review (Fienga & Minazzoli), read by both only through a tool that relays a model's answer:** reading B reports the stance as "strongly discouraged", **not forbidden**, and reports one restricted use the review describes: an ephemeris team fixing a maximum advance and finding the limit that does not degrade the residuals, which "is only an upper bound". Reading A reported that no exception for careful use is given. The two relays also differ on one sentence of §5.3. **Neither reader has seen §5 directly.**
6. **JPL approximate elements:** the table has no row for Earth (it gives the Earth–Moon barycentre) and none for Pluto. Its citation is Standish & Williams 1992; no terms of use were found.

## What this means for the rulings

- **D-134 rule 2** made Wallin et al. the sole default, "only if that paper's version of record and the second reading confirm what the preprint says". The value, error, range and level are confirmed. **The direction is not:** the paper contradicts itself. A ruling is needed on how the sign is stored and shown.
- **D-133 rule 3** was triggered on reading A's report that the review says such advances should not be read as bounds. The review's words, as relayed, are "strongly discouraged" and "not trustworthy in general", with a restricted upper-bound use by ephemeris teams. Sereno & Jetzer's use is a third party reading published advances directly, which is the use the review discourages; the classification stands on that basis, but the wording of the trigger ("cannot") is stronger than the review's. JvH should confirm, and §5 should be read directly first.
- **P3:** JPL's table cannot supply Pluto, and gives the Earth–Moon barycentre for Earth.

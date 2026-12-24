# Reading B: Solar System limit sources

- Read on 2026-12-24, about 16:05-16:20 UTC. Reader B, independent; no prior reading, repository, memory or past conversation was consulted.
- Tools: Claude in Chrome (one tab; `get_page_text`, `find`, `scroll_to`, `screenshot`, `zoom`) for Sources 1 and 2; WebFetch for Sources 3 and 4. Nothing was downloaded, clicked (only scrolling), or signed in to. No CAPTCHA or paywall appeared on any page.
- Source 1: URL read https://iopscience.iop.org/article/10.1086/520528/fulltext/70910.text.html. Whole article body read from extracted text. Equations (1) and (2), the Results weighted-average paragraph and the first two Conclusions paragraphs were also read from screenshots/zooms (symbols such as epsilon, sigma, delta-a are images and are missing from the extracted text). Tables 1 and 2 and Figures 1-4 are thumbnails/links on this page and were NOT opened (would need a click).
- Source 2: URL read https://academic.oup.com/mnras/article/371/2/626/1030582 (the first URL worked; the DOI fallback was not needed; a first attempt to navigate inside a batch call was refused by the tool, a standalone navigate succeeded). Whole article read from extracted text. Read from zoomed screenshots: Eq. (7), (8), (9), (10), (13), (14), the inline dark-matter expression in section 3.1, the inline M_eff expression, Table 1 (caption, headings, all rows), Table 2 (caption, headings, all nine rows), and the 20-30 au sentence. Eq. (1)-(6), (11), (12) and Figures 1-4 were seen only at page scale, not zoomed/transcribed.
- Source 3: URL read https://arxiv.org/pdf/2303.01821 through WebFetch, parts at offset 100000 and offset 200000 (two questions on the latter). WebFetch returns a small model's answer about the page, not the page text; every phrase below from Source 3 is as relayed by that tool and was not seen by me in the PDF itself. The parts at offset 0 and offset 300000 were not read.
- Source 4: (i) https://arxiv.org/pdf/1605.09788 and (ii) https://ssd.jpl.nasa.gov/planets/approx_pos.html, both through WebFetch (same limitation; (ii) queried twice, both answers agree digit for digit). The tool labelled all of these as stored copies (retrieved_at: 1605.09788 "2026-10-02"; JPL page "2026-12-23"; 2303.01821 "unknown").

---

## Source 1 - Wallin, Dixon & Page 2007

**(a) Journal line, dates, copyright (extracted text, page head).**
- "The Astrophysical Journal, 666:1296-1302, 2007 September 10"
- "© 2007. The American Astronomical Society. All rights reserved. Printed in U.S.A."
- "Received 2006 November 27; accepted 2007 May 21"
- Title: "Testing Gravity in the Outer Solar System: Results from Trans-Neptunian Objects". Authors: John F. Wallin, David S. Dixon, Gary L. Page.

**(b) Definition of the extra term and where it applies (section 2.2).**
- Text: "we add an additional term to the gravitational acceleration from the Sun."
- Equation (1) WAS legible in a zoomed screenshot. Transcription: g_eff = −( G M_⊙ / R² + κ ) r̂ , (1)
- Equation (2), legible: κ = { 0, R < 20 AU ; ε, R ≥ 20 AU } (2)
- Following text (symbol read from screenshot): "where ε is an arbitrary parameter we fit to the observed data for each object."
- Section 2.2 also: "effectively gravitational acceleration plus a fitted radially directed acceleration."
- Section 1: the modified program "allows a radially directed force of arbitrary strength to be added".

**(c) Sign / direction convention and where stated.**
- No sentence in sections 1-3 states in words which sign of ε is sunward or outward. The only places a convention appears:
  - Eq. (1) as printed: κ sits inside the bracket with G M_⊙/R², the whole bracket multiplied by −r̂. (As printed this places a positive κ on the same side as the solar term.)
  - Section 4 (Conclusions), in words, for the final value: "directed outward from the Sun".
- These two are recorded as printed; I have not resolved whether they agree.
- Section 3: "an acceleration of zero would indicated consistency with standard Newtonian gravity" and "An acceleration of one in these units would be expected if the Pioneer anomaly was affecting the orbits".
- The Pioneer acceleration itself is described (section 1) as "directed toward the Sun".

**(d) Heliocentric range as stated.**
- Abstract: TNOs "found orbiting between 20 and 100 AU from the Sun."
- Section 4: "for objects at heliocentric distances of 20–100 AU."
- Section 2.1 criterion: "The object must be observed at least 20 AU from the Sun".
- Section 2.2: "only one object in our sample ever goes inside the 20 AU cutoff" (object 42355).
- Eq. (2): term is zero for R < 20 AU, ε for R ≥ 20 AU.

**(e) Every place the main result is printed.**
- Abstract: NO numerical value is printed. It says only "we place tight limits on the perturbations of gravity".
- Section 3 (Results), bootstrapped residuals: "0.10 ± 0.16 times the Pioneer acceleration, where the uncertainty is a 1 σ error" (σ read from screenshot). No direction word is attached here.
- Section 3: with bootstrap errors as weights and best-fit values, "the average acceleration is identical to two significant digits."
- Section 4 (Conclusions), read from zoomed screenshot: "δa = 8.7 × 10⁻⁹ ± 1.6 × 10⁻⁸ cm s⁻² directed outward from the Sun" for 20–100 AU. Note the symbol printed here is δa (an image in the HTML; extracted text shows only "a"), not ε.
- Section 4: "This result is consistent with zero at the 1 σ limit."
- Pioneer unit (section 3): "measured in terms of the Pioneer effect acceleration of 8.74 × 10-8 cm s-2" (exponent −8, units cm s⁻²; repeated in captions of Figs 1-4).
- Section 1 gives the Pioneer value with error: "(8.74 ± 1.33) × 10-8 cm s-2 directed toward the Sun."

**(f) How the error was derived and its level.**
- Per object: bootstrap, "we created a set of 100 simulated orbits for each object" (section 2.3); "A mean and standard deviation for ε is then derived from the ensemble of runs."
- Preferred variant: "bootstrapping the residuals" (residuals resampled and added to the model orbit).
- Combination (section 3): "weighted average acceleration using the inverse of the variance as the weights (Bevington 1969)."
- Level: "the uncertainty is a 1 σ error" (section 3); figure captions say "one standard deviation from 100 trial runs".
- Section 3: "No formal error can be found" for the single best-fit model.

**(g) Alternative bootstrap variant.**
- Section 3: "bootstrapped observation" method gives "-0.23 ± 0.28 times the Pioneer acceleration."
- Same method with best-fit values and bootstrap weights: "the average acceleration is 0.03 ± 0.28."
- Section 2.3: "about 75% of the runs that bootstrapped the observations did converge".
- Section 2.3: "we believe the results from the bootstrapped residuals are more reliable."
- Section 2.3: observation-bootstrap results are presented "only for completeness."
- Section 4: bootstrapping observations "is not held to be as reliable as bootstrapping the residuals"; the two give "a cross check, albeit a weak one".

**(h) Data.**
- Section 1: "a combined total of 562 years of observations over 24 objects".
- Section 2.1: initial "31 objects from the 294,488 entries"; seven rejected; "list of 24 objects".
- Selection: at least 20 AU; "at least seven oppositions"; "at least 40 archived observations".
- Astrometry source: "Minor Planet Center Extended Computer Service (ECS)"; "2006 May 1" MPCORB.DAT; observations from "mpn.arc".
- Software: "OrbFit Consortiums OrbFit (version 3.3) program", in "a modified version".
- Ephemeris (acknowledgements): "The OrbFit program made use of JPL's DE405 ephemeris data".
- Fit method: "a modified bisection method", "about 20 iterations", parabola through the three points nearest the minimum.

**(i) Significance against the Pioneer value.**
- Section 4, read from screenshot: "inconsistent with the Pioneer anomaly at the ∼5 σ level using both variations". (The "∼" and "σ" are images; extracted text shows "at the 5 level".)
- Section 4: "All of our results were consistent (within 1 σ) with Newtonian gravity".

**(j) Caveats stated by the authors.**
- Section 2.2: "Although we realize this model is not physically realistic".
- Section 2.2: "The particular form of the transition is not well constrained by data."
- Section 2.2: adding a parameter "will inevitably lead to nonzero values in that parameter in poorly characterized data."
- Section 2.2: "Although there may be exceptions", the residual has a single minimum on selected test cases.
- Section 2.3: for poorly sampled objects ε and its errors "are being underestimated" is called "likely".
- Section 2.3: eight objects with convergence under 90% have errors "greater than 100 times the Pioneer effect."
- Section 3: weighted average means "assuming fitting ε to a single value for all the objects."
- Section 3: "the error bars on our measurements are too large to completely rule out such a correlation" (with distance).
- Section 3: "detecting small trends in the data is not possible."
- Section 3: a "weak correlation" of ε with semimajor axis and eccentricity, "well within the noise".
- Section 4: "we cannot rule out the possibility that exotic physics is affecting the Pioneer spacecraft".
- Section 4: a trend would be detected only "with an amplitude much greater than the Pioneer effect acceleration."
- Section 4: the two-method cross check is "albeit a weak one".
- Figs 3 and 4 show only objects "with errors less than ±10 times" the Pioneer acceleration.

---

## Source 2 - Sereno & Jetzer 2006

**(a) Copyright line (extracted text, foot of article).**
- "© 2006 The Authors. Journal compilation © 2006 RAS"
- Page head shows "Volume 371, Issue 2, September 2006". Title: "Dark matter versus modifications of the gravitational inverse-square law: results from planetary motion in the Solar system".

**(b) Sign convention of the extra radial acceleration.**
- In words: I found NO sentence stating that positive δA_R means outward or inward. The only verbal definitions are: section 3, "δA_R the radial component of the perturbing acceleration"; Table 1 caption, "a constant perturbative radial acceleration at the planet orbit"; Table 2 caption, "an anomalous constant radial acceleration".
- Related sign statement elsewhere (section 3, text, about Pioneer, not about δA_R): "an anomalous acceleration directed towards the Sun with a magnitude of ∼9 × 10−10 m s−2".
- Transcriptions from zoomed screenshots:
  - Eq. (7): g = −r̂ (G_∞ M / r²) [ 1 + α_Y (1 + r/λ_Y) exp{ −r/λ_Y } ].
  - Eq. (8): ω̇_p = − [ (1 − e²)^{1/2} / (n a e) ] δA_R cos f ,
  - with "n ≡ √(G_N M / a³)" the mean motion.
  - Eq. (9): ⟨ω̇_p⟩ = [ (1 − e²)^{1/2} / (n a) ] δA_R . (no minus sign printed)
  - Section 3.1 inline expression: δA_R = −(4π G_N ρ_DM / 3) r .
  - Eq. (10): ⟨ω̇_p⟩ = − (2 G_N π ρ_DM / n) (1 − e²)^{1/2} .
  - Eq. (13), line 1: ω² r = G_N M / r² − δA_r
  - Eq. (13), line 2: = G_N M_eff / r² ,
  - Sentence after Eq. (13): M_eff ≡ M(1 + δA_r / A_N) "is the effective mass felt by the orbiting planet."
  - Eq. (14): δn / n = (1/2) δA_r / A_N .
- Notation: the sentence introducing Eq. (13) prints δA_R (capital R subscript); Eq. (13), the M_eff expression, Eq. (14) and the 20-30 au sentence print δA_r (lower-case r subscript). Table 2 heading and caption print capital R.
- A_N: I found no definition of the symbol A_N in words in the extracted text (section 2.2 uses g and g_N for the MOND accelerations).
- What each implies as printed (not resolved):
  - Section 3.1 expression: a positive density ρ_DM gives a negative δA_R.
  - Eq. (9): positive δA_R goes with positive mean precession rate; Eq. (10): positive ρ_DM goes with negative precession rate. (9), the 3.1 expression and (10) carry the same relative sign.
  - Eq. (13) line 1: δA_r enters with a minus sign against G_N M/r².
  - M_eff expression: δA_r enters with a plus sign, divided by A_N. Whether that matches line 1 of Eq. (13) depends on the sign carried by A_N, which is not stated in words.
  - Eq. (14): δn/n has the same sign as δA_r/A_N.
  - Table 1: bounds on δA_R are two-sided and signed; in each row the larger-magnitude bound lies on the same side as the sign printed for the central extraprecession value.
  - Table 2: heading is an absolute value, so it carries no sign.

**(c) Table 1 in full (caption and all cells read from zoomed screenshots).**
- Caption: "2σ constraints from extraprecession of the inner planets of the Solar system." Then: δω̇_p "is the observed extraprecession rate from Pitjeva (2005b)"; δA_R "is a constant perturbative radial acceleration at the planet orbit and ρ_DM is the DM density within the planet orbit."
- Column headings: Name | δω̇_p (arcsec yr⁻¹) | δA_R (m s⁻²) | ρ_DM (kg m⁻³)

| Name | δω̇_p (arcsec yr⁻¹) | δA_R (m s⁻²) | ρ_DM (kg m⁻³) |
|---|---|---|---|
| Mercury | −0.36(50) × 10⁻⁴ | −1 × 10⁻¹² ≲ δA_R ≲ 5 × 10⁻¹³ | <4 × 10⁻¹⁴ |
| Venus | 0.53(30) × 10⁻² | −4 × 10⁻¹² ≲ δA_R ≲ 6 × 10⁻¹¹ | <8 × 10⁻¹⁴ |
| Earth | − .2(4) × 10⁻⁵ | −5 × 10⁻¹⁴ ≲ δA_R ≲ 3 × 10⁻¹⁴ | <7 × 10⁻¹⁶ |
| Mars | 0.1(5) × 10⁻⁵ | −3 × 10⁻¹⁴ ≲ δA_R ≲ 4 × 10⁻¹⁴ | <3 × 10⁻¹⁶ |

- The Earth precession cell is printed on this page as "− .2(4) × 10⁻⁵": a minus sign, a gap, then ".2(4)", with no digit before the decimal point. That is how the HTML renders it; I cannot say from this page whether a digit is missing.
- The Venus row as printed has exponent −12 on the lower bound and −11 on the upper bound; the Mercury row has −12 lower and −13 upper. Both re-checked at higher zoom.
- The ρ_DM column uses "<", the δA_R column uses "≲".

**(d) Table 2 in full (caption, headings and all nine rows read from zoomed screenshots; agrees with extracted text).**
- Caption: "2σ upper bounds from anomalous mean motion of the Solar system planets;" then "δa is the uncertainty on the semimajor axis from Pitjeva (2005b);" δA_R "is an anomalous constant radial acceleration and ρ_DM is the DM density."
- Column headings: Name | δa(m) | |δA_R| (m s⁻²) | ρ_DM (kg m⁻³). The acceleration heading is printed with absolute-value bars, |δA_R|, re-checked at higher zoom. (The extracted text drops this heading entirely.)

| Name | δa (m) | \|δA_R\| (m s⁻²) | ρ_DM (kg m⁻³) |
|---|---|---|---|
| Mercury | 0.105 × 10⁺⁰ | ≲ 4 × 10⁻¹³ | ≲ 3 × 10⁻¹⁴ |
| Venus | 0.329 × 10⁺⁰ | ≲ 2 × 10⁻¹³ | ≲ 7 × 10⁻¹⁵ |
| Earth | 0.146 × 10⁺⁰ | ≲ 3 × 10⁻¹⁴ | ≲ 8 × 10⁻¹⁶ |
| Mars | 0.657 × 10⁺⁰ | ≲ 4 × 10⁻¹⁴ | ≲ 7 × 10⁻¹⁶ |
| Jupiter | 0.639 × 10⁺³ | ≲ 1 × 10⁻¹² | ≲ 5 × 10⁻¹⁵ |
| Saturn | 0.4222 × 10⁺⁴ | ≲ 1 × 10⁻¹² | ≲ 3 × 10⁻¹⁵ |
| Uranus | 0.384 84 × 10⁺⁵ | ≲ 1 × 10⁻¹² | ≲ 2 × 10⁻¹⁵ |
| Neptune | 0.478 532 × 10⁺⁶ | ≲ 4 × 10⁻¹² | ≲ 3 × 10⁻¹⁵ |
| Pluto | 0.346 3309 × 10⁺⁷ | ≲ 1 × 10⁻¹¹ | ≲ 8 × 10⁻¹⁵ |

- The spaces inside the Uranus, Neptune and Pluto δa mantissas are as rendered (digit-group spacing).

**(e) The 20-30 au sentence (section 4; read from zoomed screenshot).**
- "Assuming δA_r being constant, it would be ≲5 × 10⁻¹² m s⁻² in the range 20–30 au,"
- continuing: "as can be inferred from Uranus and Neptune orbits, well below the anomalous Pioneer acceleration (Iorio 2006b)."
- No confidence level is attached within that sentence. The preceding sentence points to Table 2, whose caption says "2σ upper bounds".
- No sign or direction word is attached to the value in that sentence.

**(f) Every statement of confidence level.**
- Abstract: ρ_DM ≲ 3 × 10−16 kg m−3 "at the 2σ confidence level."
- Section 3: "We considered the 2σ upper bounds."
- Table 1 caption: "2σ constraints".
- Fig. 1, Fig. 2, Fig. 3, Fig. 4 captions: shadow region "ruled out at the 2σ confidence level."
- Table 2 caption: "2σ upper bounds".
- No other confidence level (1σ, 3σ, per cent) was found in the extracted text.

**(g) Cautions about errors or bounds.**
- Section 4: "Errors in Table 2 are formal and could be underestimated."
- Section 4: "Current accuracy can be determined evaluating the discrepancies in different ephemerides."
- Section 4: differences in heliocentric distance "do not exceed 10 km for Jupiter" and are "180, 410, 1200 and 14 000 km for Saturn, Uranus, Neptune and Pluto" (Pitjeva 2005b).
- Section 4: "Bounds from outer planets reported in Table 2 should be increased accordingly."
- Section 4.1: "radio-technical observations of outer planet are still missing and their orbits cannot be determined with great accuracy."
- Section 4.1: only ranging for Uranus and Neptune is Voyager 2 flyby data, accuracy "∼1 km".
- Section 4: Eq. (13) is for "a test body in a circular orbit".
- Section 3.1: "A refined analysis should consider the anisotropy in the gravitational field" from tidal forces.
- Section 5: "Results are still non-conclusive but nevertheless interesting."
- Footnote 1: their approach "is more conservative than a similar analysis" in Iorio (2006a).
- Section 3 (about Pioneer): if gravitational, "it would not be universal."

**(h) Papers supplying the inputs.**
- Extraprecession rates: Table 1 caption, "observed extraprecession rate from Pitjeva (2005b)". Reference list: "Pitjeva E. V., 2005b, Astron. Lett., 31, 340".
- Semi-major-axis uncertainties: Table 2 caption, "uncertainty on the semimajor axis from Pitjeva (2005b)".
- Ephemeris described in section 3: "The latest EPM2004 ephemerides", "more than 317 000 position observations collected over 1913–2003", cited to Pitjeva (2005a) = "Solar System Res., 39, 176".
- Ephemeris-difference figures in section 4 cited to Pitjeva (2005b).

**(i) Semi-major axis or solar mass / GM in any table.**
- No. Table 1 has no semi-major-axis column; Table 2 prints only δa (the uncertainty), not a. Neither table, nor the text I read, prints a numerical value of the solar mass, G_N, or GM. Eccentricities and mean motions are likewise not tabulated.

---

## Source 3 - Fienga & Minazzoli, arXiv:2303.01821 (read through WebFetch; phrases are as relayed by that tool)

- Section headings reported in the part read: "5 Inconsistent tests with ephemeris outputs"; "5.1 Definitions"; "5.2 The case of the advance of the perihelia and nodes"; unnumbered "Estimation of the dark matter density in the solar system"; "5.3 What can often be found in the literature"; "5.4 Why consistency matters"; unnumbered "The Pioneer anomaly"; then 6 Future directions, 7 Summary.
- Overall stance as reported: discouraged, not described as forbidden; one restricted use (an upper bound) is described.
- Section 5 intro: "any modification of the dynamical model must be re-adjusted to observations".
- 5.1: such outputs are named "derived quantities"; using them can "yield to unrealistic constraints".
- 5.1: "considering only derived quantities or un-fitted residuals is equivalent to neglecting" (sentence continues; remainder not relayed).
- 5.2: fitted advances: "the results are plagued with biases and underestimated uncertainties".
- 5.2: "the direct interpretation of these quantities" ... "in terms of possible violation of general relativity is strongly discouraged."
- 5.2: fixed-maximum-advance method: "the drawback is that what is obtained is only an upper bound"; it gives "the limit of possible rotations that one can add without degrading the planetary residuals."
- 5.2: residual precession from averaged orbits is "more likely" from "other sources of uncertainties".
- 5.2 (dark matter passage): "planetary ephemerides are not yet accurate enough to measure local dark matter influences".
- 5.3: "Most of the bounds in the literature do not come from planetary ephemerides".
- 5.3: "derived quantities are obtained assuming a specific theoretical framework"; such a constraint "is not trustworthy in general".
- 5.3: "one could very well have missed a signal in favour of the alternative theory".
- 5.4: inconsistent use "would have led to an overestimation of the constraint" (example: Bernus et al. 2019, INPOP17a, Compton wavelength).
- Pioneer passage: "a compelling illustration of the importance of developing a fully consistent model"; thermal explanation said to be "conclusively demonstrated" by Bertolami et al. (2010) and Turyshev et al. (2012); no acceleration value printed there, per the tool.
- Ephemerides/papers named with the perihelion-advance discussion (Table 10 of the review, per the tool): Pitjeva and Pitjev (2013) [EPM; full fit of advances]; Fienga et al. (2018) and Fienga et al. (2011b) [INPOP; fixed maximum advances]; Park et al. (2017) [averaging orbits]. Also Khriplovich and Pitjeva (2006) for an equation; Bernus et al. (2019) with INPOP17a in 5.4. The tool reported that DE is not named by label in Section 5, and that "Pitjeva 2005", "Wallin", "Folkner" and "Trans-Neptunian" do not appear in Section 5 text; "Iorio" (2009, 2010) and "Standish" (2010) appear in the Pioneer passage; "Page et al. (2009)" appears there.
- What the review recommends instead: 5.3, "The only way to compare the merit of two different theoretical frameworks" is to "compare statistically the accuracy of the ephemerides adjusted to the data"; section 5 intro, the model "must be re-adjusted to observations before any interpretation".
- Sereno & Jetzer (2006): cited, but not in Section 5. Reported context is Section 4.7 (MOND): two MOND effects "have been shown to be negligible considering uncertainties of planetary mean motions (Sereno and Jetzer, 2006)." Also in the reference list. Not found in the part at offset 100000-200000 (sections 3.3 to 4.4).
- Offset 100000 part (end of section 3 to section 4.4): the tool reported no discussion of supplementary advances as bounds, no Pioneer, no MOND and no Sereno there; it noted the 4.4 text was cut at the part boundary.

---

## Source 4 - baryonic-side inputs (both read through WebFetch)

**(i) IAU 2015 Resolution B3 (arXiv:1605.09788).**
- Table 1 (Section 3) as relayed: "1(GM)N⊙ = 1.327 124 4 × 1020 m3 s−2" - the tool noted superscripts were flattened in extraction, i.e. symbol (GM) with superscript N and subscript ⊙, exponent 20, units m³ s⁻².
- Appendix A, Eq. A1 as relayed: "1.3271244 × 1020 m3s−2".
- Exactness: Recommendation 1 and abstract, nominal values "which are by definition exact and are expressed in SI units."
- Rationale section: value "rounded to the precision to which both TCB and TDB values agree (Luzum et al. 2011)."

**(ii) JPL "Approximate Positions of the Planets".**
- Table 1, described as Keplerian elements with respect to the "mean ecliptic and equinox of J2000", "valid for the time-interval 1800 AD - 2050 AD." Values as relayed (two independent queries, identical):

| Row label | a (au) | rate (au/Cy) |
|---|---|---|
| Mercury | 0.38709927 | 0.00000037 |
| Venus | 0.72333566 | 0.00000390 |
| EM Bary | 1.00000261 | 0.00000562 |
| Mars | 1.52371034 | 0.00001847 |
| Jupiter | 5.20288700 | -0.00011607 |
| Saturn | 9.53667594 | -0.00125060 |
| Uranus | 19.18916464 | -0.00196176 |
| Neptune | 30.06992276 | 0.00026291 |

- The Earth row is labelled "EM Bary" ("Earth/Moon Barycenter"); there is no row labelled Earth.
- Pluto is not listed: "The former planet Pluto has also been removed."
- What the elements represent: "Approximate positions of the planets may be found by using Keplerian formulae"; "Lower accuracy formulae for planetary positions"; the elements are "simply the result of being adjusted for a best fit" (the tool added: not a mean).
- Validity: "the elements are not valid outside the given time-interval over which they were fit."
- Citation given by the page: an "article written by E.M. Standish and J.G. Williams in 1992", linked to a listing titled "Orbital Ephemerides of the Sun Moon and Planets". The tool reported no book, publisher or page numbers on the page.
- Permission statement: "It has been published here with permission from the author and reformatted for optimal web-based presentation."
- Terms of use: the tool reported no explicit terms-of-use or copyright statement for this content; footer items are link labels "Privacy", "Image Policy", "Site Manager: Ryan Park", "URS Clearance: CL#21-4165".

---

## Not legible / not found

- Source 1: Table 1 (object list, inner/outer radii) and Table 2 (per-object bootstrap results) were not opened; no per-object values were read. Figures 1-4 not read.
- Source 1: no numerical result is printed in the abstract.
- Source 1: no sentence in words defining which sign of ε is sunward; the only direction word for the result is in section 4. Whether Eq. (1) and the section 4 wording agree was not resolved.
- Source 1: the Results sentence "0.10 ± 0.16" carries no direction word.
- Source 2: no sentence in words defining the sign convention of δA_R / δA_r.
- Source 2: no definition in words of A_N found.
- Source 2: Table 1, Earth extraprecession cell renders as "− .2(4) × 10⁻⁵" with no leading digit; whether a digit was lost in the HTML cannot be determined from this page.
- Source 2: Eq. (1)-(6), (11), (12) not transcribed from zoom; Figures 1-4 not read.
- Source 2: the PDF version was not opened (would require a click/download); everything is from the HTML page.
- Source 2: no semi-major axis, mean motion, eccentricity, solar mass or GM value is printed in either table.
- Source 3: none of the text was seen directly; all phrases are relayed by WebFetch's model and could be inexact (the tool itself flagged one phrase as "wording not exact"). Parts at offset 0-100000 and 300000-306670 were not read. Section 4.4 was cut at a part boundary; sections 4.5-4.7 were covered only via the offset-200000 answers. Table 10 values were not requested or read.
- Source 4 (i): superscripts/subscripts flattened in the tool's extraction; the exponent "20" and units were stated by the tool as its reading of "1020 m3 s−2". The leading "1" in "1(GM)N⊙" as relayed is unexplained (not resolved).
- Source 4 (ii): values relayed by the tool, not seen in the page by me; the full bibliographic reference for Standish & Williams (book, publisher, pages) is not given on the page per the tool; no licence/terms statement found. Whether the minus signs are printed as hyphen or minus characters is not known.
- All WebFetch results were labelled stored copies; the live pages may differ.

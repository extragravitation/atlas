# Screening: Milky Way entry, the four Gaia DR3-era curves (D-129, D-132)

- **Date run:** 2026-12-22
- **Run by:** Claude (AI), for JvH. Metadata only: no table of the curve was opened and no value was recorded. Each fetch was instructed not to return velocities or masses. **Disclosure:** the web-search result snippets used to find the papers displayed abstract-level numbers (among them a velocity gradient, a circular velocity at the solar position, and fitted halo masses). None is recorded here or used.
- **Readings:** a first pass and, the same evening, a checking pass on different copies (§1). Both by the same AI reader, so this is not the two-reader standard.
- **Ruling applied:** D-129 rules 1 to 5 and 7. This is the "confirm at source" step of rule 1 and the checks of rule 5 (licence, machine-readable table, method, assumptions), plus rule 4 (is a baryonic model published or cited).
- **How it was read:** through the session's web fetch tool, which answers questions about a page and returned stored copies (retrieval dates below). It does not return the page text, so no file hash could be taken. **Every row needs an independent second reading with hashes before anything is built** (D-050, D-110 rule 5). The fetch tool reads long pages in parts; where a part was not read, the row says so.
- **Not a search.** The four candidates were named in D-129. No query for further curves was run, so the selection protocol's search window is not engaged.

## 1. References, as confirmed

| # | Reference | Journal record | arXiv | Read at | Stored copy dated |
|---|---|---|---|---|---|
| M1 | Wang, Chrobáková, López-Corredoira & Sylos Labini 2023 | ApJ 942, 12; doi 10.3847/1538-4357/aca27c (ADS 2023ApJ...942...12W, from a search result) | 2211.05668 | iopscience.iop.org/article/10.3847/1538-4357/aca27c (version of record); arxiv.org/abs/2211.05668v2 | 2026-12-11; 2026-10-07 |
| M2 | Zhou, Li, Huang & Zhang 2023 | ApJ 946, 73; doi 10.3847/1538-4357/acadd9 | 2212.10393 | iopscience.iop.org/article/10.3847/1538-4357/acadd9 (version of record); arxiv.org/abs/2212.10393 and arxiv.org/pdf/2212.10393 (v1) | not stated; 2026-11-28; unknown |
| M3 | Ou, Eilers, Necib & Frebel 2024 | MNRAS 528, 693; doi 10.1093/mnras/stae034 (ADS 2024MNRAS.528..693O, from a search result) | 2303.12838 | arxiv.org/pdf/2303.12838 (v2, 2023-05-26) and its ar5iv copy (first 200,000 of 292,378 characters). **Version of record not read** (doi.org and OUP not reachable). The paper was accepted seven months after v2 and may differ | 2026-12-04; 2026-12-01 |
| M4 | Jiao, Hammer, Wang, Wang, Amram, Chemin & Yang 2023 | A&A 678, A208; doi 10.1051/0004-6361/202347513; published online 2023-10-27 | 2309.00048 | aanda.org abstract page and full-text page (version of record; first 100,000 of 169,323 characters of the full text); arxiv.org/pdf/2309.00048 (v4) | 2026-12-22; not stated; 2026-10-13 |

## 2. What each source gives

| # | Curve table | Machine-readable | Licence, as read | Observed side: data and distances | Equilibrium method | Baryonic model (D-129 rule 4) |
|---|---|---|---|---|---|---|
| M1 | Table 1 (R, v_c, σ) | **Yes**: an ASCII download of Table 1 on the journal page | **CC BY 4.0** (journal page: "Original content from this work may be used under the terms of the Creative Commons Attribution 4.0 licence") | Gaia DR3 sources, anticentre region, \|Z\| < 3 kpc; distances by Lucy's inversion of the parallax errors, in cells, not per star | Time-independent Jeans equation, axisymmetric potential; V_Z terms and the ⟨V_Z V_R⟩ cross term neglected | **None found.** A tracer disc density is stated; no bulge, disc or gas mass model. **g_obs only; no ratio** |
| M2 | Table 4 (R, V_c, σ, N) | **Yes**: an ASCII download of Table 4 on the journal page | **CC BY 4.0** (journal page, same wording as M1) | Luminous red giants from APOGEE DR17 and LAMOST DR8; distances from a machine-learned absolute magnitude; astrometry from **Gaia EDR3**, as the journal page and the preprint state | Jeans equation, axisymmetric potential; ⟨V_R V_z⟩ neglected | **Yes, without gas, and partly fitted to the curve.** Bulge from Binney & McMillan 2011; thin and thick discs with local surface densities fixed from Huang et al. 2016 and Flynn et al. 2006; **the two disc scale lengths are free parameters of the fit to the rotation curve**, with an NFW halo. See finding 3 |
| M3 | Table 1 (R, v_c, asymmetric errors, N) | Not mentioned in the preprint | Preprint: "© 2023 The Authors"; no licence stated. Journal licence **not read** | 33,335 red giants from APOGEE DR17; spectrophotometric parallaxes from a data-driven model trained on Gaia DR3 | Jeans equation, axisymmetric potential; the ∂⟨v_R v_z⟩/∂z term omitted, and stated by the paper to dominate the systematics at large radius | **Yes, with gas.** Fixed to model B2 of de Salas et al. 2019 (stellar disc, Hernquist bulge, dust, H I and H2 gas): "we assume the baryonic potential is fixed" |
| M4 | Table 3 (R, V_c, σ; statistical and systematic combined in quadrature) | None found. The preprint says "The data underlying this article will be shared on request to the corresponding author"; the end of the journal page was not read | **CC BY 4.0** (journal page: "Open Access article, published by EDP Sciences, under the terms of the Creative Commons Attribution License"; "© The Authors 2023") | **A re-analysis of M1's Gaia DR3 velocity field**, with a changed gradient term and a systematic budget | Jeans equation, axisymmetric potential, disc at equilibrium; asymmetric-drift correction applied; cross term treated as a systematic | **Yes.** Bulge and disc combinations following Iocco et al. 2015, and model B2 of de Salas et al. 2019 (the only one with gas). Only the halo parameters are sampled in the fit, so the baryons appear fixed per model: an inference from the fit description, not a statement in the paper |

## 3. Findings

1. **Three observed-side measurements, not four.** M4 re-analyses M1's data (confirmed on the journal page). Under D-129 rule 3 it is still its own curve, but the page must say that M1 and M4 share one velocity field. Deviation #18 treats a re-analysis as default only where unique; whether that precedence applies here needs a ruling (Q1).
2. **M1 has an open licence and a file, and no baryonic model** (checked across the whole ar5iv text). Under D-129 rule 4 its g_obs may be shown and no ratio is computed.
3. **M2's baryonic model cannot supply g_bar as it stands.** Its disc scale lengths are fitted to its own rotation curve, together with a halo. Deviation #6 bars any input derived from the system's own kinematics. M2 also has an open licence and a file, so its g_obs can be shown.
4. **As read, no source's baryonic model is free of the Milky Way's own dynamics** (§6). B2's stellar masses cite a dynamical model of the bulge region; the Iocco et al. 2015 family normalises its disc to a dynamical surface density and its bulge to a microlensing optical depth; M2 fits its disc scale lengths to its own curve. Only B2's gas and dust components are set from emission maps. Under deviation #6, no g_obs/g_bar ratio can be computed from any of the four as their models stand (Q2).
5. **All four curves rest on the same equilibrium assumption** (the axisymmetric, steady-state Jeans equation). The spread between them does not measure that assumption. D-109 rule 3's equilibrium test applies to this entry.
6. **M2 states Gaia EDR3, not DR3.** D-129 rule 1 calls all four "Gaia DR3-based". To be stated as each source states it.
7. **Licences are settled for three sources** (M1, M2, M4: CC BY 4.0, read on the journal pages). M3 is link-only until its journal licence is read (D-129 rule 5).

## 4. Questions for JvH's ruling

- **Q1.** Is M4 shown as a fourth curve beside M1, labelled as a re-analysis of the same data, or as an alternative to M1 only?
- **Q2.** Deviation #6 bars any input derived from the system's own kinematics. §6 finds that every baryonic model used by the four sources has a stellar part set, at least partly, by Milky Way dynamics. Options: (A) the entry shows the observed curves only, with no ratio and the reason stated; (B) deviation #6 is relaxed for the Milky Way and the ratio is shown with a flag; (C) a g_bar lower limit from the gas components alone, as for the X-COP clusters without stellar data (#129); (D) a later search for a stellar mass model set by star counts and photometry only. Claude recommends A now, with D left to the next protocol version.
- **Q3.** D-129 rule 4 says the Atlas uses the baryonic model a source "gives or cites". M4 gives several. All of them, as an assumption range, or the one the source adopts as its default?
- **Q4.** Does the entry wait for the equilibrium test (D-109 rule 3), or ship with the flag A2319 carries?
- **Q5 (D-129 rule 7, still open).** Preprints. Not needed for these four, which are all refereed.

## 5. Next steps

1. M3 at the version of record (licence, table, data statement): JvH's browser is needed for OUP. Then an independent second reading of all four, with file hashes.
2. The unread parts of the long pages (§6). They cannot rescue a full ratio: B2's bulge mass is dynamical on what is already read.
3. A frozen package specification and reproduction test, written before any table value is opened.

## 6. How the baryonic models were set (the Q2 reading, 2026-12-22)

Same reader and tool as above. Only the method of each model was asked for. Mass values the tool returned are not recorded here.

| Model | Used by | Component | How it is set, as read | Read at |
|---|---|---|---|---|
| B2, de Salas et al. 2019 (arXiv 1906.06133; journal reference not shown on the copy read) | M3 (fixed), M4 | Gas (H I, H2) and dust | Double-exponential profiles from Misiriotis et al. 2006 (A&A 459, 113), who fit H I and CO maps and far-infrared maps; H2 through a CO-to-H2 factor citing Dame et al. 2001. No kinematics in the part read (first 100,000 of 172,835 characters). Helium is not mentioned, there or in M3 | ar5iv copies of 1906.06133 and astro-ph/0607638 |
| | | Stellar disc and bulge | Shapes: disc from Misiriotis et al. 2006 (near-infrared maps), bulge a Hernquist profile. **Masses:** a disc mass citing Portail et al. 2015 and Bland-Hawthorn & Gerhard 2016, with the bulge set to a fixed fraction of bulge plus disc. Portail et al. 2015 (arXiv 1502.00633; doi 10.1093/mnras/stv058) is a made-to-measure **dynamical** model fitted to star densities and bulge kinematics. Bland-Hawthorn & Gerhard 2016 (ARA&A 54, 529; arXiv 1602.07702), read in part (see below): its bulge stellar mass (§4.2.4) is Portail et al.'s, from the same dynamical models; its thin-disc mass appears as a margin value at §5.1.3 **with no derivation in the parts read**; §2.2 gives two totals for the Galaxy's stellar mass, one "from direct integration of starlight and an estimate of the mass-to-light ratio" and one from dynamical model fitting. So the bulge mass is dynamical, and the disc mass's basis is **not established** | ar5iv 1906.06133 §2.1.2; arxiv.org/abs/1502.00633; arxiv.org/abs/1602.07702 |
| | | In de Salas et al.'s own fits | The baryonic parameters are varied under Gaussian priors in a fit to the Eilers et al. 2019 curve. M3 does not use those fitted values: its Table 2 is "Input parameters", "chosen and fixed to replicate the model B2" | ar5iv 1906.06133 §3.2; ar5iv 2303.12838 §5 |
| Iocco, Pato & Bertone 2015 (Nature Physics 11, 245; arXiv 1502.03821) | M4 | Bulge | Seven shapes; normalised to a **microlensing optical depth** | arxiv.org/pdf/1502.03821 |
| | | Disc | Five shapes; normalised to the local stellar surface density of Bovy & Rix 2013 (ApJ 779, 115; arXiv 1309.0809), a **dynamical** measurement from stellar phase-space data | arxiv.org/pdf/1502.03821; arXiv listing of 1309.0809 |
| | | Gas | Two morphologies with CO-to-H2 ranges; Iocco et al. include gas in every combination. The first reading of M4 found gas only in its B2 model; how M4 uses the family is not settled | arxiv.org/pdf/1502.03821; arxiv.org/pdf/2309.00048 |
| M2's own model | M2 | Discs | Scale lengths fitted to M2's rotation curve (finding 3) | journal page |

**Not read:** Bland-Hawthorn & Gerhard 2016 outside characters 0 to 100,000 and 300,000 to 700,000 of 986,066 (so not §2.2 onward to §4.2, nor §6.3 onward, where §6.4 gives the dynamical total); the last 6,665 characters of de Salas et al. 2019; the second half of Misiriotis et al. 2006; whether a microlensing optical depth falls under deviation #6 (it is a gravitational measure of mass, not a kinematic one), which is a question for ruling.


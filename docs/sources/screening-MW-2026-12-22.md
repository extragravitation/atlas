# Screening: Milky Way entry, the four Gaia DR3-era curves (D-129, D-132)

- **Date run:** 2026-12-22
- **Run by:** Claude (AI), for JvH. One reader. Metadata only: no circular-velocity value, error or mass was read or recorded. Each fetch was instructed not to return them.
- **Ruling applied:** D-129 rules 1 to 5 and 7. This is the "confirm at source" step of rule 1 and the checks of rule 5 (licence, machine-readable table, method, assumptions), plus rule 4 (is a baryonic model published or cited).
- **How it was read:** through the session's web fetch tool, which answers questions about a page and returned stored copies (retrieval dates below). It does not return the page text, so no file hash could be taken. **Every row needs a second reading at the version of record, with hashes, before anything is built** (D-050, D-110 rule 5).
- **Not a search.** The four candidates were named in D-129. No query for further curves was run, so the selection protocol's search window is not engaged.

## 1. References, as confirmed

| # | Reference | Journal record | arXiv | Read at | Stored copy dated |
|---|---|---|---|---|---|
| M1 | Wang, Chrobáková, López-Corredoira & Sylos Labini 2023 | ApJ 942, 12; doi 10.3847/1538-4357/aca27c (ADS 2023ApJ...942...12W, from a search result) | 2211.05668 | iopscience.iop.org/article/10.3847/1538-4357/aca27c (version of record); arxiv.org/abs/2211.05668v2 | 2026-12-11; 2026-10-07 |
| M2 | Zhou, Li, Huang & Zhang 2023 | ApJ; doi 10.3847/1538-4357/acadd9. **Volume and page unverified** | 2212.10393 | arxiv.org/abs/2212.10393 and arxiv.org/pdf/2212.10393 (v1, a draft dated 2022-12-21). **Version of record not read** | 2026-11-28; unknown |
| M3 | Ou, Eilers, Necib & Frebel 2024 | MNRAS 528, 693; doi 10.1093/mnras/stae034 (ADS 2024MNRAS.528..693O, from a search result) | 2303.12838 | arxiv.org/pdf/2303.12838 (v2, 2023-05-26). **Version of record not read.** The accepted paper is dated seven months after v2 and may differ | 2026-12-04 |
| M4 | Jiao, Hammer, et al. 2023 | A&A, published online 2023-10-27, article aa47513-23 (from a search result). **Volume and article number unverified; full author list not read** | 2309.00048 | arxiv.org/pdf/2309.00048 (v4, 2023-09-22, marked "A&A proofs"). **Version of record not read** | 2026-10-13 |

## 2. What each source gives

| # | Curve table | Machine-readable | Licence, as read | Observed side: data and distances | Equilibrium method | Baryonic model (D-129 rule 4) |
|---|---|---|---|---|---|---|
| M1 | Table 1 (R, v_c, σ) | **Yes**: an ASCII download of Table 1 on the journal page | **CC BY 4.0** (journal page: "Original content from this work may be used under the terms of the Creative Commons Attribution 4.0 licence") | Gaia DR3 sources, anticentre region, \|Z\| < 3 kpc; distances by Lucy's inversion of the parallax errors, in cells, not per star | Time-independent Jeans equation, axisymmetric potential; V_Z terms and the ⟨V_Z V_R⟩ cross term neglected | **None found.** A tracer disc density is stated; no bulge, disc or gas mass model. **g_obs only; no ratio** |
| M2 | Table 4 (R, V_c, σ, N) | Not mentioned in the preprint | Preprint: arXiv non-exclusive licence 1.0. Journal licence **not read** | Luminous red giants from APOGEE DR17 and LAMOST DR8; distances from a machine-learned absolute magnitude; astrometry from **Gaia EDR3**, as the preprint states | Jeans equation, axisymmetric potential; ⟨V_R V_z⟩ neglected | **Yes, without gas.** Plummer bulge (Binney & McMillan 2011); exponential thin and thick discs with local surface densities from Huang et al. 2016 and Flynn et al. 2006. See question Q2 |
| M3 | Table 1 (R, v_c, asymmetric errors, N) | Not mentioned in the preprint | Preprint: "© 2023 The Authors"; no licence stated. Journal licence **not read** | 33,335 red giants from APOGEE DR17; spectrophotometric parallaxes from a data-driven model trained on Gaia DR3 | Jeans equation, axisymmetric potential; the ∂⟨v_R v_z⟩/∂z term omitted, and stated by the paper to dominate the systematics at large radius | **Yes, with gas.** Fixed to model B2 of de Salas et al. 2019 (stellar disc, Hernquist bulge, dust, H I and H2 gas) |
| M4 | Table 3 (R, V_c, σ; statistical and systematic combined in quadrature) | No. "The data underlying this article will be shared on request to the corresponding author" | "© ESO 2023" on the proofs. Journal licence **not read** | **A re-analysis of M1's Gaia DR3 velocity field**, with a changed gradient term and a systematic budget | Jeans equation, axisymmetric potential, disc at equilibrium; asymmetric-drift correction applied; cross term treated as a systematic | **Yes.** Bulge and disc combinations following Iocco et al. 2015, and model B2 of de Salas et al. 2019 (the only one with gas) |

## 3. Findings

1. **Three observed-side measurements, not four.** M4 re-analyses M1's data. Under D-129 rule 3 it is still its own curve, but the page must say that M1 and M4 share one velocity field. Deviation #18 treats a re-analysis as default only where unique; whether that precedence applies here needs a ruling (Q1).
2. **M1 has the cleanest licence and file, and no baryonic model.** Under D-129 rule 4 its g_obs may be shown and no ratio is computed.
3. **Only two distinct baryonic models carry gas or stand alone:** B2 of de Salas et al. 2019 (used by M3 and M4), and M2's own model, which has no gas. The Iocco et al. 2015 family in M4 has no gas either. The baryonic side is therefore less independent than the observed side.
4. **All four curves rest on the same equilibrium assumption** (the axisymmetric, steady-state Jeans equation). The spread between them does not measure that assumption. D-109 rule 3's equilibrium test applies to this entry.
5. **M2 states Gaia EDR3, not DR3.** D-129 rule 1 calls all four "Gaia DR3-based". To be stated as each source states it.
6. **Licences are settled for one source only (M1).** M2, M3 and M4 are link-only until their journal licences are read (D-129 rule 5).

## 4. Questions for JvH's ruling

- **Q1.** Is M4 shown as a fourth curve beside M1, labelled as a re-analysis of the same data, or as an alternative to M1 only?
- **Q2.** Deviation #6 bars any input derived from the system's own kinematics. A Milky Way baryonic model whose parameters were fitted to a rotation curve or to local stellar kinematics would breach it. Not yet read: how B2, the Iocco et al. models and M2's disc parameters were set. Read de Salas et al. 2019, Iocco et al. 2015, Misiriotis et al. 2006 and M2 §5 for this before any g_bar is computed.
- **Q3.** D-129 rule 4 says the Atlas uses the baryonic model a source "gives or cites". M4 gives several. All of them, as an assumption range, or the one the source adopts as its default?
- **Q4.** Does the entry wait for the equilibrium test (D-109 rule 3), or ship with the flag A2319 carries?
- **Q5 (D-129 rule 7, still open).** Preprints. Not needed for these four, which are all refereed.

## 5. Next steps

1. Second reading of M2, M3 and M4 at the version of record, with licences and file hashes. JvH's browser is needed for OUP (M3) and aanda.org (M4), which the workspace cannot reach.
2. The Q2 reading of the baryonic-model sources.
3. A frozen package specification and reproduction test, written before any table value is opened.

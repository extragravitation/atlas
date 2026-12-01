# Method gaps and reading notes

1. **Triangulum II (m000058): method incomplete for σ, so g_obs is left blank.** Kirby et al. 2017 (p.6, Table 3 and §3.4) give two upper limits: σ_v < 3.4 km/s (90% C.L.) and < 4.2 km/s (95% C.L.). METHOD §3 step 1 says "an upper limit is used at its stated value", but it does not say which confidence level to use when a paper gives more than one. The per-system table also names no level. I did not choose one. For reference only, the g_obs upper limit would be 4.870515e-11 m s⁻² at 90% or 7.432169e-11 m s⁻² at 95%. g_bar does not depend on σ, so it is given.

2. **Pisces II (m000052): the distance column is not named.** Sand et al. 2012 Table 5 (p.16) prints three moduli for Pisces II: 21.36 (M92 fiducial), 21.22 (M3/M13) and 21.31 ("Adopted", [Fe/H] = −2.0). The locator names only the row. I used the paper's own "Adopted" value, 21.31. This follows the same reasoning METHOD §4 gives for Andromeda XVI, and it is the value Richstein 2022 Table 3 says it takes from Sand 2012. The method should name the column.

3. **Hydra II (m000040): σ is an upper limit.** Geha 2026 Table A1 prints only column 17 (σ95 = 4.11 km/s); columns 14 to 16 are −999. I used it as an upper limit, so g_obs is an upper limit.

4. **Υ_V beyond the table's range.** The McLaughlin & van der Marel MW rows reach [Fe/H] = −2.29 at the low end. Hydra II (−2.41), Bootes II (−2.51) and Pisces II (−2.45) use the end value, (M/L)1 = 1.931, which gets the flag `beyond_source_range`.

5. **Small reading notes (not gaps):**
   - Phoenix: the ellipticity e = 0.3 in Battaglia 2012 Table 1 is marked "beyond 4.5′", meaning it applies to the outer population only. It was used as printed.
   - Andromeda I: Tollerud 2012 marks σ with a "*" for possible contamination from M31 substructure.
   - Richstein 2024 Table 2 and Richstein 2022 Table 3 head the column "mV", not "m_V,0". The text (2024 §3.2; 2022 l. 234) says the magnitudes come from extinction-corrected photometry, so they were taken as m_V,0.
   - Van de Rydt 1991 (Phoenix): M_V and the modulus were read from the OCR text layer and checked against the rendered page images.

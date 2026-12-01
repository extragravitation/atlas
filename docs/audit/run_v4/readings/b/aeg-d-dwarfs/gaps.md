# Method gaps and reading notes

1. **Triangulum II (m000058): method incomplete, g_obs.** Kirby et al. 2017 prints two upper limits on sigma (p.6 Table 3 and Sect. 3.4): < 3.4 km/s (90% C.L.) and < 4.2 km/s (95% C.L.). Richstein 2024 Table 2 repeats both ("<3.4,<4.2"). METHOD.md §3 step 1 says an upper limit "is used at its stated value" but does not say which confidence level to use when two are printed. g_obs was not computed. For information only, not entered in values.csv: 3.4 km/s gives 4.8705e-11 m s^-2 and 4.2 km/s gives 7.4322e-11 m s^-2 (upper limits). g_bar does not depend on sigma and was computed.
2. **Pisces II (m000052): distance column not named.** Sand 2012 Table 5 (p.16) prints three moduli in the Pisces II row: 21.36 (M92 fiducial), 21.22 (M3/M13) and 21.31 ("Adopted ([Fe/H]=-2.0)"). The per-system table says only "row Pisces II. Read as the distance modulus." I used the paper's own adopted value, 21.31. Richstein 2022 Table 3 (p.12) prints the same 21.31 and says it comes from Sand 2012. If the method intends another column, this row changes.
3. **Upsilon_V end value:** Hydra II (-2.41), Bootes II (-2.51) and Pisces II (-2.45) are below the lowest MW [Fe/H] in the clusters table (-2.29), so the end value (M/L)1 = 1.931 was used, as §3 step 5 says (beyond_source_range).
4. **Reading notes (no change to the computation):**
   - Andromeda IX: the ellipticity is printed as 0.00 (+0.16 -0.00). It is a best value, not an upper limit, so it was used as 0.00, which makes R_h = r_h.
   - Andromeda I: Tollerud's sigma (10.2) carries the asterisk "Kinematics ... may be moderately affected by contamination due to M31 substructure".
   - Phoenix: Battaglia 2012 Table 1 says e and P.A. "refer to the outer population" (beyond 4.5 arcmin). They were used as printed, as the method says.
   - Phoenix: the van de Rydt page numbers in the locator are journal pages (134, 136). In the scan they are PDF pages 5 and 7.
   - Fornax: Munoz's M_V is converted with Munoz Table 1's R = 147.0 kpc (D-061 item 3). L_V then uses the Oakes modulus 20.770 (D = 142.561 kpc).
5. I applied the rounding in METHOD.md §3 (R_h, D, L_V and M_gas to 6 significant figures, m_V,0 to 4 decimals).

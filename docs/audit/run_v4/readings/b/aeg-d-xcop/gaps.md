# Reader notes (222dc0e7e1bf)

- No method gaps for the 10 rows: METHOD §3 step 1 takes g_obs = GOBS and g_bar = GBAR unchanged. No constants or arithmetic needed.
- Archive and e-print sha256 match sources.json; the five gbar_gobs member hashes match members_sha256.
- Row counts are 19/21/22/20/27 = 109, as METHOD §2 states. Each measurement_id maps to the stated file row under the METHOD ordering rule.
- Errors: on all 109 rows GOBS_ERR_LO, GOBS_ERR_HI < GOBS and GBAR_ERR < GBAR, as METHOD claims. Neither the FITS headers nor the paper state the confidence level.
- Paper locators (hydromass.tex): l.263 is in \subsection{Optimization} (starts l.256, the 5th subsection of the Mass modeling section, so §3.5). The "correction" fields in rows.json quote "§3.4", which is wrong, and their own notes already say so. l.453 and l.456 are the g_obs and g_bar equations. l.101–112 is §2.4.1 BCG (dynamical M/L, Υ*DYN). l.410 says ICL is "not included in our analysis". l.458 says both NP and Einasto are used for g_obs.
- Open point (not a gap in the arithmetic): nothing in the FITS file or the paper says which g_obs method (NP or Einasto) the released GOBS holds. The l.445 caption says the data points are NP, so that link is only implied.
- RADIUS is not stated to be 3D in the file. It is recorded only and does not enter g_obs or g_bar.

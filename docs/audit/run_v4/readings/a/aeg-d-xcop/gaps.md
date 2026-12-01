# Reader notes

- All 10 rows: method complete (read GOBS and GBAR from HDU 1 of the named file, row counted from 1, used unchanged). No constants needed; no conversions.
- Member hashes of the five gbar_gobs files match sources.json. Row counts (19/22/20/27 for A644/A2029/A2142/A2319) and the measurement-id ordering in METHOD §2 agree with each row's source_ref.
- Column units in the FITS headers are as METHOD states (RADIUS kpc; accelerations m/s^2).
- sources.json gives S3's file as `eprints/ep_2205.01110v1`; it was found at `files/ep_2205.01110v1` (gzip tar, hydromass.tex inside).
- Locator checks in hydromass.tex: l.263 is in §3.5 Optimization (starts l.256), so the source_ref's "§3.4" is wrong, as the locator note already says; l.453 = g_obs equation; l.456 = g_bar equation; BCG dynamical M/L (Upsilon_*DYN) is in §2.4.1 BCG (l.101-112); l.410 says ICL is not included; l.458 names both g_obs methods.
- Not stated by the source (not method gaps for the value, but open): which g_obs method the released GOBS holds; confidence level of errors; whether RADIUS is 3D.

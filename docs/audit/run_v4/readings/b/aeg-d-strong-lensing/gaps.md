# Reader notes (no row marked method incomplete or unreadable)

- All 10 rows computed by the written method. Every input was found at the place the locator gives.
- Locator column labels differ in spelling only from the printed headers: R10 Table 2 col. 7 is printed `log_10 (M_Ein/M_sun)` (locator `log10(M_Ein/M_sun)`); col. 8 is a LaTeX header (locator `log10(M*Chab/M_sun)`). R10 names are printed `SDSSJhhmm+ddmm`, matched by J-coordinate as METHOD.md says.
- R13 `MChaBC2` is printed as an integer in units of 1e10 Msun (e.g. J0405-0455 = 1, +1/-1). Used at printed precision as METHOD.md §2.4 says; this makes g_bar for low-mass SLACS rows coarse (up to ~50% rounding).
- R5 R_e (ms_arxiv.tex lines 1800/1898/1900/1906/1916/1987) was read and equals VizieR table4 `Re`; not used in the value (METHOD "Inputs listed but not used").
- Cosmologies checked in the papers: R5 §1 (Om=0.3, OL=0.7, H0=70); R10 §1 (Om=0.274, OL=0.726, H0=70). R13 cosmology not needed (masses printed).
- Minor method ambiguity, not blocking: §2 step 4 says the profile route uses "M★,total"; R10 Table 2 note says col. 8 is "the estimated stellar mass assuming a Chabrier IMF from Shu et al. (2015)" without the word "total"; taken as total per METHOD §3 route table.

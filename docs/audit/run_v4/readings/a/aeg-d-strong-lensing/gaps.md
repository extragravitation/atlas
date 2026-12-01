# Notes from independent reading

- No row was method incomplete or unreadable. All inputs were found at the locators given.
- R13 `MChaBC2` is printed as an integer in units of 10^10 Msun (e.g. J0405-0455 prints `1`, i.e. 1e10 Msun, with e_=1, E_=1). Per METHOD §2 step 4 it is used at printed precision, so g_bar for these rows carries a large rounding uncertainty (up to ±50 % for single-digit values) that is not part of the stated error.
- R10 rows: z_S only enters D_s, D_ls, which are not needed because M_E is printed; R_E uses D_l only.
- R5 rows: R_e read from ms_arxiv.tex (S29) at the listed line; carried, not used.
- Cosmology checked in the PDFs: R5 §1 (Omega_M=0.3, H0=70); R10 §1 (Omega_m=0.274, Omega_Lambda=0.726, H0=70).
- b_4 solved numerically: 7.6692494.

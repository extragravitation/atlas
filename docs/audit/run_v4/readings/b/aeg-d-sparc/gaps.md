# Reader notes

- All 170 rows computed from METHOD.md §1–3 alone; no step needed guessing. No row marked method incomplete or unreadable.
- Mass-model rows: located by counting data lines after the last dash line (file line 25), so data row k = file line k+25; read by header byte positions (file has CRLF line ends). Galaxy rows: data row k = file line k+98, split on white space.
- Every mass-model row's ID matched the row's `system`; every galaxy-table row locator matched the galaxy found by name. Every row listing a Vbul input had Vbul != 0, and every row without one had Vbul = 0.
- D in the mass-model file matched D in Table 1 for every row (not used in g, per method).
- Minor: the source_ref texts contain "[value]" placeholders (Υ, f_D, H0); these do not affect g_obs or g_bar. sources.json mentions a gas-profile assumption for three galaxies (S3 §3.3, l. 199) that METHOD.md does not describe; it does not change the arithmetic as written. The arXiv tarball (S3) was not needed and not opened.
- Uncertainties (§4) were not requested in values.csv and were not computed.

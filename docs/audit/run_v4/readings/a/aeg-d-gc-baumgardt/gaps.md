# Reader notes (no row blocked)

All 10 rows were computed from the written method alone; no step was missing for these rows. All inputs were found where the locators point.

Minor points, none of which changed a value here:
- mwgc.dat Part I: the header label "RA   (2000)   DEC" spans several white-space tokens. The right-edge rule does not say whether "(2000)" counts as a label. I treated each header token as a label. R_Sun and M_V,t are unaffected.
- veldis.html: the method does not give the line used as the row's "place". I report the line on which the row's `<tr>` starts.
- METHOD §2 lists NStar only for the default ranking. Each of these 10 clusters has exactly one line-of-sight candidate that passes the 0.80 coverage cut, and that candidate is always RV. The others are D21 for NGC 6362 (cov 0.355), L15 for NGC 6388 (0.386) and L13 for NGC 1904 (0.200).
- King-model check: log10 x_t matches the models table's Conc to 2 decimals for all 10 clusters. F(R_h) comes out at about 0.500 (checked for NGC 5466 and NGC 6388).
- The method gives no audit tolerance, so I report values to 7 significant figures.
- NGC 5634 has a RV coverage of 0.824, just above the 0.80 cut.

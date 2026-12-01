# Reader notes

- No row was method-incomplete or unreadable. All 170 rows computed from METHOD.md §1 and §3 only (C = 3.2407792894443656e-14, Υ_disk = 0.5, Υ_bul = 0.7).
- Checked for every row: the mass-model row's ID equals the system name; the SPARC Table 1 row named by the locator is that galaxy; Table 1 rows split into 19 white-space fields; the D repeated in the mass-model file equals Table 1 D (not used in g).
- The 118 rows with no Vbul input listed all have Vbul = 0.00 in the file. In inputs.csv that value is listed with at_locator "no" only because the locator does not name it, which is what the method expects (§2).
- R is not named as a column in any locator; it is read from the row the first locator names (method §2), so it is marked "yes". Inc and e_Inc are likewise read from the Table 1 row the distance locator names, as §2 says.
- 15 rows have a negative velocity component (mostly Vgas); the sign was kept per §3 step 3.
- Small gap in the text: §2 says the mass-model file is read "by the byte positions its header gives". The file has CRLF line endings. The byte positions still fit once the trailing CR is removed. The method does not mention this, but it does not change any value.
- The uncertainties (§4) are given in the notes column for the record. They are not the audited values. In §4, the term "2 δi / tan i" was evaluated with i and δi in radians, as stated.

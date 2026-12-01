# Reader notes (e0499cc6c492)

- No method gaps for the 10 rows: METHOD.md §1–3 fully specifies the constants, row/column mapping and arithmetic. No row is marked method incomplete or unreadable.
- All archive hashes (both source files, and the three *_Nobins.txt members and README.txt) match sources.json; RAR_paper_Brouwer_4.tex matches the stated SHA-256 45aa25ab…4b19.
- Every input was found at its locator (member, data row, column; column 4 and 5 per the locator note). Data row k is at file line k+1 (one `#` header line).
- Column 1 is headed `Radius(m/s^2)` in the file; its reading as g_bar rests on the paper (l. 174 confirms 15 log bins between 1e-15 and 5e-12 m/s^2). Independently, each column-1 value equals the arithmetic midpoint of bin k from the §4 formula to within the 5-significant-figure rounding of the file (|rel diff| <= 3e-5).
- rows.json refers to v2/reading/kids-bins.md; that file was not provided, so it was not read. The midpoint check above was done from the formula instead.
- Constant used: 4 G M_sun / pc^2 = 5.575329e-13 m s^-2 per (M_sun pc^-2), from the values stated in METHOD.md §1 (no astropy call; the stated numeric values were used directly).
- m000002 (KiDS-bright row 2) is a recorded, not plotted, row per METHOD.md §3.3; its values are computed the same way.

# Notes from the independent reader

- No row needed "method incomplete" or "unreadable". Every input was found where the locator says.
- File hashes: mwgc.dat and veldis.html match sources.json. The two VizieR VOTables do not match the whole-file `sha256` in sources.json: their header gives request_date 2026-12-01T18:25:03, not 2026-10-30. Their content from `<RESOURCE` does match `content_sha256` (619b71cf… clusters, 3109d33f… models), so the data are the same.
- Check from §4 step 1: for all 10 clusters, log10 x_t from my King integration matches the models `Conc` within 0.005.
- Small gaps in the method (my reading, none changes a result here):
  - §3 does not say what happens when NStar is non-numeric. I counted it as 0. No default row depends on this, because every default is RV.
  - §2 says only that the Harris Part I/II rows end at the next part's header. I took Part I to run up to the "Part II:" title line, and Part II up to "Part III".
  - §4 step 2 leaves the outer cylinder integral's quadrature open. I used the trapezoidal rule on a 4001-point grid concentrated near R, interpolating ρ from the RK4 grid.
- The line numbers given for veldis.html are the line where each `<tr>` starts, which is one line above the row's first cell.
- Each row's number of RV bins matches the number of sigma_los inputs in rows.json. NGC 6715 is not among these rows, so the >200″ cut was not used.

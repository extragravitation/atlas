# Research Note (RNAAS) on Atlas v0.4: draft

**Status:** draft for JvH's review. **Not submitted.** JvH submits it himself, through the AAS Journals portal, after reading every line (AAS AI guidelines: no text may be used unsupervised).

- `rnaas.tex`: AASTeX 6.31 with the `RNAAS` option, the version installed here. The AAS prefers v7+; the same source should compile on Overleaf's AASTeX 7 template.
- `figure1.pdf`, `figure1.png`: made by `make_figure.py` from the six v3 measurement tables, as released in v0.4. `figure1_counts.json` holds the counts the script found.
- `rnaas.pdf`: the compiled draft.

**Limits.**
- 983 words by the AAS's `texcount` command, which includes references and captions; the limit is 1,500.
- The abstract is 135 words; the limit is 150.
- One figure and no table.

**Every number in the text is checked against the released files:**
- 3,837 recorded and 3,734 plotted rows: the Methods page and `figure1_counts.json`.
- SPARC: 3,391 rows in 175 galaxies.
- Globular clusters: 62 of 155 clusters.
- Dwarfs: 56 of 65, with 7 upper limits.
- X-COP: 109 rows in 5 clusters.
- Strong lenses: 94 of 212 systems.
- KiDS: 22 of 45 bins.
- 88 % SPARC share: 3,391 / 3,837 = 88.4 %.
- Audit v4: 220 values, 219 agreed, 1 method gap, closed by D-128 (`docs/audit/AUDIT_RESULT_v4.md`).

**References** are taken from the "Cite" text of each dataset page, which was checked against the sources (D-114). Bolton et al. 2008's author list was confirmed on ADS and arXiv:0805.1931.

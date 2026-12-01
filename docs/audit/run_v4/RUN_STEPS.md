# Audit v4: run procedure (plan v4, D-125)

Committed after the seed and draw (#272) and before any packet is built or opened. It fixes the order of work and the tools; the plan fixes the rules. Where the two differ, the plan wins, and the difference is reported as a deviation.

## Tools

| Step | Tool |
|---|---|
| Draw | `docs/audit/sample_v4.py`, `docs/audit/choose_pages_v4.py` (frozen with the plan; already run, #272) |
| Packets | `docs/audit/build_packets_v3.py`, unchanged (SHA-256 `bbbae34ed45aa183ab175505722d26a059c8868b7f9a284d5571b54383fe1b02`), run with `--brief docs/audit/run_v4/BRIEF.md` |
| Comparison and verdict | `docs/audit/compare_v4.py` (frozen with the plan) |
| Provenance | `docs/audit/provenance_check_v3.py`, unchanged (SHA-256 `9902e35fd1cb93a21e2835002195c81d7f24dc172857a5b7ebf3678a10224766`) |
| Term scan | `docs/audit/term_scan.py` (v2, unchanged; plan §3.2) |

## The brief

`BRIEF.md` (SHA-256 `47a9b7dd2bdc737036a6a9fe74101642c460c112daeb8e9d12b8462f15f58c0a`) is the quoted text of plan v4 §2.6, copied mechanically, block-quote markers removed. It is passed to the builder explicitly because the builder's built-in default reads "auditing measurements of a public dataset" where plans v3 and v4 say "auditing one measurement of a public dataset". Audit v3 used that default (its RUN_STEPS called it "exactly as written"); that one-word difference is reported in this run's deviations as a finding about v3, found on 2026-12-01 while preparing this step.

## Order

1. **Seed, audited commit, draw.** Done (#272): NIST pulse 2044990; audited commit `f005b03`; `sample.csv` and `pages.csv`.
2. **Packets.** Build one packet set per reader, A and B, in separate folders outside the repository, from the 220 sampled measurement identifiers, at the audited commit. List any missing or hash-mismatched file in `MISSING.txt`, and supply it only as plan §2.5 says (JvH downloads it; its hash is checked). Before any reader starts, check every packet holds every file its `sources.json` names with a matching hash.
3. **Readings.** Give each reader its own packet and nothing else. Readers are fresh agents told to work only in their folder. Their outputs are copied into `readings/a` and `readings/b` without being edited.
4. **Comparison.** `python docs/audit/compare_v4.py compare docs/audit/run_v4/readings docs/audit/run_v4/sample.csv`.
5. **Third reader.** Every "reader disagreement" row goes to a fresh reader C with the same packet and brief (`readings/c`). Then re-run step 4.
6. **Provenance.** `python docs/audit/provenance_check_v3.py <packets> docs/audit/run_v4/readings docs/audit/run_v4/sample.csv docs/audit/run_v4/provenance.csv`.
7. **Adjudication.** Claude adjudicates at source, quoting the source, one line per row in `adjudication.csv`, for Atlas discrepancies, unresolved disagreements, unreadable rows, blocking method gaps and provenance "review" rows. Disclosed as not blind.
8. **Verdict.** `python docs/audit/compare_v4.py verdict docs/audit/run_v4`; report the verdict and the strict verdict.
9. **Part B.** Term scan on the built site at the audited commit; two fresh readers review the pages of plan §3.3, including `pages.csv` and the per-dataset methods pages.
10. **Result.** `AUDIT_RESULT_v4.md` as plan §4 says, whether the audit passes or fails.

Every step's records are merged as they are made (D-120).

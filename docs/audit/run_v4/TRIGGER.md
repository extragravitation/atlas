# Audit v4: trigger and seed (plan v4 §1, §2.3)

- **Trigger commit:** `16689894ad171023b34ae550b0247b90e2577c1a`, "Audit plan v4 frozen (D-125) (#258)". Merged on JvH's "merge 258", committed 2026-11-27T17:50:37Z.
- **Frozen files** (`data/frozen/audit-plan-v4.json`): `AUDIT_PLAN_v4.md` SHA-256 `3dd6a680c52ff7d8de16faf932c07c72ee2264e1d7e806a5dbf090c32522686d`, with `sample_v4.py`, `choose_pages_v4.py` and `compare_v4.py`.
- **Seed rule:** the `outputValue` of the NIST Randomness Beacon (version 2.0, chain 2) pulse with the earliest `timeStamp` at or after 2026-11-28T17:50:37Z, which is 24 h after the trigger commit. Pulses come once a minute, so this is expected to be the pulse stamped 2026-11-28T17:51:00.000Z (10:51 in Calgary).
- **Fallback:** if NIST is unreachable for 72 h after that time, the drand mainnet round with the earliest time at or after 2026-11-28T17:50:37Z.
- **Freeze:** from the trigger commit to the end of the readings, no change to methods text or package data is merged (plan §1). Any change that is merged anyway is listed as a deviation.
- **Seed record:** to be added after the pulse exists, before anything is drawn.

## Seed status, 2026-11-28 18:06 UTC

- **No qualifying NIST pulse yet.** At 18:06 UTC (after the seed time, 17:50:37Z), chain 2's latest pulse (`/beacon/2.0/chain/2/pulse/last`) is index 2044989, stamped 2026-11-26T18:08:00.000Z. The server answers (HTTP 200). `/pulse/time/1795888237000` and pulse 2044990 return 404 "Pulse Not Available". The beacon has published nothing for about 48 h. The response read is committed as `nist_last_pulse_2026-11-28.json`.
- **How the plan applies (§2.3, unchanged):**
  - The seed stays the earliest NIST chain 2 pulse at or after 17:50:37Z, whenever NIST publishes it.
  - If none exists by 2026-12-01T17:50:37Z (72 h after the seed time), the drand mainnet fallback applies. That is the round with the earliest time at or after 17:50:37Z.
  - "Unreachable" is read here as "no qualifying pulse can be obtained". The server answering without publishing does not count as reachable. This reading is recorded now, before any qualifying value exists from either source.
- **Nothing is drawn.** No sample row is known. The freeze of plan §1 continues until the readings end.

## Seed status, 2026-11-29 18:06 UTC

- Still no qualifying NIST pulse. Chain 2's latest is still index 2044989, stamped 2026-11-26T18:08:00Z, and `/pulse/time/1795888237000` returns 404. The plan (§2.3, as recorded on 2026-11-28) still applies: wait for NIST until 2026-12-01T17:50:37Z, then fall back to drand. Nothing is drawn.
- **Site changes merged since the trigger commit,** to be listed as differences in the result (plan §1): #264, #265, #266 and #267. All are interface and navigation work, with no methods text or package data.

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

## Seed record, 2026-12-01

- **When it was read.** The scheduled seed task fired at 17:38:55Z, started by hand ahead of its 17:55Z slot. Nothing was read from NIST or drand until after 17:50:37Z, the end of the 72 h window. The first read was at 17:51:15Z.
- **NIST published again before the window closed.** At 17:51:15Z, chain 2's `/pulse/last` was index 2045195, stamped 2026-12-01T17:49:00Z. The beacon resumed with index 2044990, stamped **2026-12-01T14:24:00.000Z**, about 3 h 26 min before the window closed. The primary rule therefore applies, and the drand fallback does not.
- **Seed:**
  - Pulse: NIST Randomness Beacon v2.0, chain 2, index **2044990**, `timeStamp` **2026-12-01T14:24:00.000Z**.
  - Read at https://beacon.nist.gov/beacon/2.0/chain/2/pulse/2044990 and committed as `seed_pulse.json` (SHA-256 `42b83adcc3f76b29e9d84f7e47044838471597ae5ad1e47d9866984a7c989b85`).
  - `outputValue` (the seed): `1343E308F85DB6BD4B054F324F772363013A386BE97537218C109A9F4C57B9C2179673F94BEBE19429851E42BBA10D497C538710A87465DD1F64B1490809894E`.
  - It is the earliest pulse at or after 2026-11-28T17:50:37Z: the pulse before it, index 2044989, is stamped 2026-11-26T18:08:00.000Z (`seed_pulse_previous.json`, SHA-256 `b28f8e83ef25ec217b0f2debd13caa8f1a4e54bbd86a0edbe60d0ca0b6904a1f`).
  - Its `statusCode` is 2, the beacon's flag for a pulse that follows a gap in the chain's schedule.
  - Chain checks across the gap: the SHA-512 of this pulse's `localRandomValue` equals the `precommitmentValue` of pulse 2044989, and this pulse's `previous` value equals that pulse's `outputValue`. So the chain is unbroken. The pulse signature was not verified here.
  - Read by index: the beacon's `/pulse/time/1795888237000` address answered HTTP 302 to NIST's web page, as in audit v3.
  - Read by Claude, in the session, at 2026-12-01T17:51–17:53Z.
- **Audited state:** `main` at the start of the run, commit `f005b03e8ae430f4c888def6ba72a8992f0864c5`.
- **Draw** (plan §2.4), run on that commit:
  - `python docs/audit/sample_v4.py <seed>` gives `sample.csv` (SHA-256 `38e3d73c34bf01e6597c8650bed4b7177407ca409b86779a586c2185a5dcb40e`): 220 sampled rows (SPARC 170; X-COP, KiDS-1000, strong lensing, globular clusters and dwarfs 10 each), plus the ranked reserve.
  - `python docs/audit/choose_pages_v4.py <seed>` gives `pages.csv` (SHA-256 `a58e83673b77b1f431445bdf76c20fabbc27c4033dd366dedb35bb65fb45197b`): two system pages per dataset.
- **Differences from the trigger commit** (plan §1): #264, #265, #266 and #267 (interface and navigation); #269 (decision D-126); #270 (the envelope and systematics lenses, merged before the run as D-126, amended, allows). None changes methods text or package data.

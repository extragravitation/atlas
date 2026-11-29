# Lens previews, 2026-11-29 (exploratory)

These are exploratory previews of the assumption envelope and the systematics lens, made before D-126 fixed their rules. They are not part of the Atlas, they are not tests, and nothing here is cited as a result.

- `envelope.mjs` evaluates the registry's own formula text at the registered minimum and maximum of each dataset-wide assumption. It reads the built site's data payloads from v3 packages.
- `plot.py` draws both figures: `envelope.png` and `systematics_sparc.png`.

**Kept for transparency (D-126, rule 5).** Four SPARC properties (inclination, effective surface brightness, distance method and quality flag Q) were looked at before the property rule was written. The rule therefore takes every eligible property, not a selection.

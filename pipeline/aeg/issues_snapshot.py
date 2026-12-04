"""Snapshot of the known issues on GitHub, used by the site build when GitHub cannot be reached.

The Known issues page reads GitHub Issues at build time (D-020). When the API is unreachable or
rate-limited, the page used to show only titles in the technical layer (audit v4 Part B; D-127 rule 7).
This writes the fields the page uses to data/registry/issues_snapshot.json, so an offline build shows
the same descriptions, and says how old they are.

Usage (from the repository root, with the GitHub CLI signed in):

    gh api 'repos/extragravitation/atlas/issues?labels=known-issue&state=all&per_page=100' --paginate \
      | python3 -m aeg.issues_snapshot

Issues that a package lists but that are not labelled known-issue are fetched one by one with `gh api`.
"""

from __future__ import annotations

import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "data/registry/issues_snapshot.json"
REPO = "extragravitation/atlas"
KEEP = ("number", "title", "state", "body", "html_url", "created_at", "closed_at")


def _listed_in_packages() -> set[int]:
    nums: set[int] = set()
    for f in (ROOT / "data/packages").glob("*/v*/known_issues.json"):
        for k in json.loads(f.read_text()).get("issues", []):
            nums.add(int(k["issue"]))
    return nums


def _parse_pages(text: str) -> list[dict]:
    # `gh api --paginate` concatenates JSON arrays; decode them one after another.
    dec, i, out = json.JSONDecoder(), 0, []
    text = text.strip()
    while i < len(text):
        obj, j = dec.raw_decode(text, i)
        out.extend(obj if isinstance(obj, list) else [obj])
        i = j
        while i < len(text) and text[i].isspace():
            i += 1
    return out


def main() -> int:
    items = [i for i in _parse_pages(sys.stdin.read()) if "pull_request" not in i]
    have = {i["number"] for i in items}
    for n in sorted(_listed_in_packages() - have):
        r = subprocess.run(["gh", "api", f"repos/{REPO}/issues/{n}"], capture_output=True, text=True)
        if r.returncode == 0:
            items.append(json.loads(r.stdout))
    issues = sorted(({k: i.get(k) for k in KEEP} for i in items), key=lambda x: x["number"])
    snap = {"taken": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"), "repository": REPO, "issues": issues}
    OUT.write_text(json.dumps(snap, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(issues)} issues written to {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

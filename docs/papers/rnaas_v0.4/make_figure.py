"""Figure 1 of the RNAAS note on Atlas v0.4.

Reads the six v3 measurement tables exactly as released in v0.4 (data/packages/*/v3/tables/
measurements.ecsv), keeps the rows the map plots, and draws g_obs against g_bar on log axes, with
dynamics and lensing in separate panels (the Atlas never merges the two channels). No fit is drawn.
Rows with g_bar <= 0 cannot be shown on a log axis; they are counted and reported, not dropped silently.

Run from the repository root:  python3 docs/papers/rnaas_v0.4/make_figure.py
"""
from pathlib import Path
import json
import numpy as np
from astropy.table import Table
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent

# name, label, colour, marker, size, zorder
DYN = [
    ("aeg-d-sparc", "SPARC rotation curves", "#9a9a9a", "o", 4, 1),
    ("aeg-d-gc-baumgardt", "Globular clusters", "#257de0", "s", 16, 3),
    ("aeg-d-dwarfs", "Local Group dwarfs", "#f47230", "D", 16, 4),
    ("aeg-d-xcop", "X-COP clusters", "#00b894", "^", 14, 2),
]
LENS = [
    ("aeg-d-strong-lensing", "Strong lenses (projected)", "#257de0", "s", 16, 2),
    ("aeg-d-kids1000-rar", "KiDS-1000 stacks", "#f47230", "o", 22, 3),
]


def load(name):
    t = Table.read(ROOT / f"data/packages/{name}/v3/tables/measurements.ecsv", format="ascii.ecsv")
    plotted = np.array([str(x) != "false" for x in t["plotted"]]) if "plotted" in t.colnames else np.ones(len(t), bool)
    g = np.array(t["g_obs"], float)[plotted]
    b = np.array(t["g_bar"], float)[plotted]
    lim = np.array([str(x) for x in t["limit"]])[plotted]
    return g, b, lim, len(t)


def panel(ax, sets, title):
    counts = {}
    for name, label, col, mk, s, z in sets:
        g, b, lim, nrec = load(name)
        pos = b > 0
        up = pos & (lim == "upper")
        pt = pos & (lim != "upper")
        ax.scatter(b[pt], g[pt], s=s, c=col, marker=mk, lw=0.4, edgecolors="white", zorder=z, label=label)
        if up.any():
            ax.scatter(b[up], g[up], s=s * 2.2, c=col, marker="v", lw=0.4, edgecolors="white", zorder=z)
        counts[name] = {"recorded_rows": int(nrec), "plotted_rows": int(len(g)), "shown": int(pos.sum()),
                        "upper_limits_shown": int(up.sum()), "g_bar_nonpositive": int((~pos).sum())}
    lo, hi = 1e-15, 3e-8
    ax.plot([lo, hi], [lo, hi], color="#191919", lw=0.8, zorder=0)
    ax.text(2e-15, 5e-15, r"$g_{\rm obs}=g_{\rm bar}$", rotation=45, fontsize=7, color="#191919",
            rotation_mode="anchor", va="bottom")
    ax.set_xscale("log"); ax.set_yscale("log")
    ax.set_xlim(lo, hi); ax.set_ylim(lo, hi); ax.set_aspect("equal")
    ax.set_xlabel(r"$g_{\rm bar}$ (m s$^{-2}$)")
    ax.set_title(title, fontsize=9)
    ax.grid(True, which="major", color="#e6e6e6", lw=0.5, zorder=-1)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    ax.legend(loc="lower right", fontsize=7, frameon=False, handletextpad=0.3, markerscale=1.3)
    return counts


plt.rcParams.update({"font.size": 8, "font.family": "DejaVu Sans"})
fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.1, 3.7), sharey=True, constrained_layout=True)
c = panel(a1, DYN, "(a) Dynamics")
c.update(panel(a2, LENS, "(b) Lensing"))
a1.set_ylabel(r"$g_{\rm obs}$ (m s$^{-2}$)")
fig.savefig(OUT / "figure1.pdf")
fig.savefig(OUT / "figure1.png", dpi=300)
(OUT / "figure1_counts.json").write_text(json.dumps(c, indent=1) + "\n")
print(json.dumps(c, indent=1))

#!/usr/bin/env python3
"""Generate web/data/study.json for dollar-auction-escalation-entrapment."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 435,
    "slug": "dollar-auction-escalation-entrapment",
    "title": "The $1 Auction That Sells for $3.40",
    "question": "How can a completely 'rational' room end up paying $3.40 (or $20!) for a crisp $1 bill?",
    "parent": "WorldSim",
    "section": "X",
    "section_name": "Weird money, game theory & freakonomics audits",
    "places": [
      "GLOBAL",
      "US",
      "EU"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "prize": 1.0,
  "step": 0.05,
  "bids": [
    0.5,
    0.95,
    1.05,
    1.5,
    2.0,
    3.4
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()

# The $1 Auction That Sells for $3.40

> **How can a completely 'rational' room end up paying $3.40 (or $20!) for a crisp $1 bill?**

When the runner-up also forfeits their bid, every single step past $1 looks locally rational: risk $0.05 more to dodge an instant −$0.95 loss — trapping both players in an escalating loss spiral!

- **Live interactive site:** [https://sanh2o.github.io/dollar-auction-escalation-entrapment/](https://sanh2o.github.io/dollar-auction-escalation-entrapment/)
- **Study ID:** Tier 3 `#435` · Weird money, game theory & freakonomics audits · Parent: `WorldSim`
- **Coverage:** GLOBAL, US, EU

## Practical takeaway

- Spot all-pay auctions early: if quitting destroys your sunk spend AND rivals feel the same, **never place the first bid** — or set a hard public walk-away ceiling beforehand.
- The only winning move in Shubik's game (if you aren't the auctioneer) is refusing to play.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Real players may collude beforehand, stop out of spite, or hit finite wallet limits.

## License

MIT License — see [`LICENSE`](LICENSE).

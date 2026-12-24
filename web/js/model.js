export function dollarAuctionOutcome(prize, topBid, step = 0.05) {
  const b = Math.max(step, Number(topBid) || step);
  const runner = Math.max(0, b - step);
  const winnerNet = prize - b;
  const runnerNet = -runner;
  const collected = b + runner;
  return { winnerNet, runnerNet, collected, totalPlayerLoss: Math.max(0, collected - prize) };
}

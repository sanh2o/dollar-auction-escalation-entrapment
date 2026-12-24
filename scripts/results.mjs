import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { dollarAuctionOutcome } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.bids.map(b => ({ b, ...dollarAuctionOutcome(data.prize, b, data.step) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['top_bid,winner_net,runner_net,collected', ...rows.map(r => `${r.b.toFixed(2)},${r.winnerNet.toFixed(2)},${r.runnerNet.toFixed(2)},${r.collected.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — The $1 Auction That Sells for $3.40', '',
  `At a top bid of **$3.40** (5¢ step), the winner loses **$2.40**, the runner-up loses **$3.35**, and the auctioneer collects **$${rows[5].collected.toFixed(2)}** for a $1 bill.`, '',
  '## What This Calculation Cannot Say',
  '- Finite wallets, spite, and pre-game collusion break infinite escalation.', ''
].join('\n'));
console.log('Wrote dollar auction results');

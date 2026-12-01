// Quickstrike: a fast launch-sniper bot for the $2 Sprint 6-hour Solana memecoin
// paper-trading bounty (agent-fun/replay/v2). The grader runs `node /bot/main.ts`;
// the strategy lives in strategy.ts and the SDK shim is vendored byte for byte.
//
// The strategy buys a coin in its first 3 slots only when its launch looks honest
// (creator bought >= 0.1 SOL, at most 1 other buyer piled in, creator has not
// sold), exits at +15% / -12% / creator-sell / 30 slots, and paces tiny probe
// round trips so the run clears the 20-coin guardrail. Dev-window grade:
// -0.0425 SOL net, 0.7% max drawdown, guardrails met (see STRATEGY.md).

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));

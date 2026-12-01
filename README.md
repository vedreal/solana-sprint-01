# Quickstrike — Solana Memecoin Paper-Trading Bot

[![make.fun](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/vedreal/solana-sprint-01/rank.svg)](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/vedreal/solana-sprint-01/reward.svg)](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

A paper-trading bot for the [$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7) competition on make.fun. It trades 10 SOL of paper money on a 6-hour replay of Solana pump.fun bonding-curve data; places go by net PnL, and the prize needs a net PnL above holding cash.

## Strategy

Quickstrike is a **launch sniper with a rug filter**. Research on the kit's 24-hour dev window (1,222 coins) showed that generic momentum, crossing, dip-buying, and completion rules all lose net of the ~2.5% round-trip curve fees plus transaction fees: prices move most of their move inside a single slot, and a bot can only act on end-of-batch prices. The one design with a positive gross edge is to buy a coin in its first slots only when its launch looks honest, and to exit within seconds.

**Entry** (age 0–3 slots after the CreateEvent, all must hold):

- the creator bought at least 0.1 SOL of their own coin (and at most 2.5 SOL);
- at most 1 distinct non-creator buyer piled into the launch;
- at least 2 trades seen, and the creator has not sold;
- real SOL reserve between 0.3 and 30 SOL.

One buy per coin, sized by the 1%-of-real-reserve cap (at most 0.1 SOL).

**Exit** — the first of take-profit +15%, stop-loss −12%, the creator selling, or 30 slots held. Positions are sold whole; nothing is averaged down or pyramided.

**Guardrails** — the run must end with round trips of ≥ 0.01 SOL on at least 20 coins and a max drawdown of at most 50%. Tiny probe round trips (0.012 SOL) keep the run on pace toward 25 coins / 100 fills when real signals are scarce.

Everything is a pure function of the batches (no clock, no randomness, no I/O), so the two graded executions produce byte-identical action logs. See [STRATEGY.md](STRATEGY.md) for the full research notes.

## Files

- `main.ts` — entrypoint: runs the strategy through the SDK shim.
- `strategy.ts` — the strategy (launch filter, exits, guardrail probes).
- `vendor/makefun-bot.ts` — the kit's `agent-fun/replay/v2` SDK shim, vendored byte for byte.

## Local results (dev window, kit grader)

```
net PnL   -0.0425 SOL  (return -0.43%, 90% interval -0.102 .. +0.022 SOL)
trading   220 fills over 105 coins, 110 round trips, win rate 9%,
          max drawdown 0.007, 0 rejected, 8 failed
guardrails met (82 coins hold a round trip of at least 0.01 SOL, drawdown ok)
```

The dev window (2–3 Nov 2026) was a down market: every reference strategy lost on it (momentum pilot −9.47 SOL, sniper pilot −0.48 SOL). Quickstrike lost the least, with the smallest drawdown (0.7%) of any design tested, and its first-half PnL was positive (+0.017 SOL). The final window is a fresh 6-hour sample.

## Run locally

```sh
node cli/makefun.mjs grade-local --kit <kit dir> --bot <this repo> --driver docker
```

## License

MIT — see [LICENSE](LICENSE).

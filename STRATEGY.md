# Quickstrike research notes

All numbers below are from the kit's dev window: 24 hours of pump.fun data,
2–3 Nov 2026, 128,058 events, 1,222 coins in the universe sample (35 completed).

## What does not work

- **Momentum** (accelerating net inflow, price near window high, pyramid into
  strength): −9.47 SOL, 95% drawdown. It holds losers too long and pyramids into
  tops.
- **Crossing entry** (buy the first batch where real SOL reserve crosses 1–2 SOL,
  TP +30% / SL −15%): −1.35 to −2.59 SOL. The naive analysis looked great
  (+30% hit before −15% on 73% of coins), but that edge is an intra-slot
  artifact: dozens of trades land in one slot, so by the time a bot can act on
  the end-of-batch price the move has already happened. With actionable
  end-of-batch prices the edge is +0.3–0.9% of stake per trade — below the
  ~2.7% round-trip cost.
- **Dip buying** (buy −20% from the recent high): mean forward return −10.8%.
- **Completion trade** (buy coins with real reserve ≥ 30–50 SOL and hold to
  migration): −1.11 to −3.43 SOL. 66% of coins at ≥ 50 SOL do complete, but the
  average completion multiple is only 1.19× and trailing stops shake the bot
  out before completion.
- **Holding winners** (no take-profit, wide trailing stop, long max hold):
  consistently worse than a fast exit — winners fade within seconds on this
  market.

## What works

A **launch snipe with a rug filter**. Buy in the first 3 slots only when:

- creator's own buys ≥ 0.1 SOL (real skin in the game),
- at most 1 distinct non-creator buyer in the launch (a launch bundled by many
  wallets is a dump in waiting),
- at least 2 trades seen, creator has not sold.

Tightening those filters monotonically improved the dev result:

| filter | net PnL (SOL) | trips | max DD |
| --- | --- | --- | --- |
| sniper pilot defaults | −0.479 | 347 | 0.052 |
| fillTarget 0 (no order splitting) | −0.462 | 345 | 0.051 |
| maxBuyers 2 | −0.321 | 279 | 0.037 |
| maxBuyers 1 | −0.248 | 210 | 0.027 |
| + minDevBuy 0.1 SOL | −0.182 | 192 | 0.023 |
| + minTrades 2 | −0.171 | 196 | 0.022 |
| Quickstrike (this bot, + probes, hold 30) | **−0.040** | 107 | **0.007** |

## Fees

Per round trip: 1.25% curve fee each way + 0.000105 SOL transaction fee per
order. On a 0.01 SOL stake the transaction fees alone are ~2% of stake, which
is why stakes are sized up to the 1%-of-reserve cap and order splitting is
off. The 2.5% curve fee is unavoidable; the gross edge has to beat it.

## Guardrails

The competition requires round trips of ≥ 0.01 SOL on at least 20 coins and
max drawdown ≤ 50%. The tight screen yields ~24 coins per 6-hour window, so
probe round trips (0.012 SOL) pace the run toward 25 coins / 60 fills as
insurance. The kit grader confirms: 82 coins hold a qualifying round trip,
drawdown 0.7%.

## Final-window note

The dev window was a down market — every design lost on it. The final window
is a fresh 6-hour sample collected after the deadline. Quickstrike was chosen
for the smallest loss, the smallest drawdown, and a positive first-half PnL
(+0.017 SOL) on dev, not for a dev profit it does not have.

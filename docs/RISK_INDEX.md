# Red Flag Index (0–10)

Think of the score as **“rug‑compatibility” risk**, not a prediction.

## What pushes the score higher

### Liquidity / Exit Risk
- low LP depth vs current volume
- steep estimated slippage for modest order sizes
- LP removals, or unusual LP owner behavior

### Holder Concentration
- top10 / top25 share too high
- sudden reshuffles (large holders splitting into fresh wallets)
- deployer‑linked clusters among top holders

### Flow / Behavior
- wash-like buy/sell looping (same wallets, short cycles)
- maker count low but tx count high
- repeated “fresh wallet” patterns that look engineered

## Interpretation guide

- **0–2:** low observed risk (still meme‑coin risk)
- **3–5:** mixed; size smaller; watch exits
- **6–8:** high exit risk; treat as a hot potato
- **9–10:** extreme; avoid unless you *want* the gamble

## Notes

The score is only as good as the data available at scan time.

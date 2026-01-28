# Architecture

Nosferatu AI is intentionally **explainable**: every output can be traced back to concrete on‑chain observations.

## High-level flow

```mermaid
flowchart TD
  A[CA / Pair] --> B[Resolvers]
  B --> C[LP + DEX Context]
  B --> D[Holders Snapshot]
  B --> E[Recent Tx / Flow]
  D --> F[Wallet Clusters]
  E --> G[Flow Features]
  C --> H[Liquidity / Slippage Features]
  F --> I[Concentration Features]
  H --> J[Feature Store]
  I --> J
  G --> J
  J --> K[Risk Scorer 0–10]
  K --> L[Explainable Note Generator]
  L --> M[JSON Report + Human Note]
```

## Modules

- `packages/core` – feature extraction + scoring
- `packages/cli` – local CLI runner (`nosferatu scan <CA>`)
- `packages/collectors` – RPC/DEX adapters + caching
- `packages/web` – minimal dashboard (optional)

## Design rules

1. **No opaque “signal” output**: the system emits a risk note, not a trade instruction.
2. **Deterministic scoring**: given the same inputs, you get the same score.
3. **Auditability**: store raw inputs + derived features for every scan.

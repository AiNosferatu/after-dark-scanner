# Nosferatu AI
**Solana intel after dark.** Liquidity traps, holder clusters, wallet flow.

Nosferatu AI is a lightweight, explainable pipeline for **early risk notes** on newly created Solana tokens.
It does **not** output “buy/sell signals”. It outputs *context* and *risk flags* so you can size appropriately.

> **NFA.** This repository is for research / monitoring. Use at your own risk.

## What it does
- Ingests a CA (mint) or a pair address
- Pulls on-chain + DEX context (LP depth, holder concentration, wallet clusters, flow)
- Computes a **Red Flag Index (0–10)** and produces a short “risk note”
- Keeps a full audit trail: inputs → features → score → notes

## Red Flag Index (0–10)
The score is a *risk meter*, not a rug verdict.
High scores typically correlate with:
- thin LP + steep slippage
- top holders controlling a large portion of supply
- same-wallet looping / wash volume patterns
- fast holder reshuffles into fresh wallets
- deployer-linked clusters dominating flow

See `docs/red-flag-index.md`.

## Repository layout
- `apps/api` – REST API (`/scan`) that returns score + notes
- `apps/worker` – background scanner scaffold for new pairs
- `packages/core` – scoring + explainable notes
- `packages/adapters` – RPC/Dex adapters (stubs + examples)
- `docs` – methodology
- `examples` – curl / Node / Python clients
- `ops` – systemd + docker snippets

## Quick start
```bash
npm install
cp .env.example .env
npm run dev:api
```

Built: 2026-01-28


## Quick start

```bash
npm i
npm run build
node packages/cli/bin/nosferatu.js scan <CA>
```

See `docs/RISK_INDEX.md` for the score meaning.

const express = require("express");
const fs = require("fs");
const path = require("path");

const { computeRedFlagIndex, buildRiskNote } = require("../../packages/core/src");
const { fetchLpSnapshot, fetchTopHoldersApprox } = require("../../packages/adapters/src");

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 8080;
const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";
const DEXSCREENER_BASE_URL = process.env.DEXSCREENER_BASE_URL || "https://api.dexscreener.com";

function nowIso(){ return new Date().toISOString(); }

function persistAudit(record){
  const dir = path.join(process.cwd(), "data", "audit");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${Date.now()}-${record.ca}.json`);
  fs.writeFileSync(file, JSON.stringify(record, null, 2));
  return file;
}

app.get("/health", (_req,res)=>res.json({ ok:true, ts: nowIso() }));

app.post("/scan", async (req,res)=>{
  const ca = (req.body?.ca || "").trim();
  if(!ca) return res.status(400).json({ ok:false, error:"Missing ca" });

  try{
    const lp = await fetchLpSnapshot(DEXSCREENER_BASE_URL, ca);
    const holders = await fetchTopHoldersApprox(SOLANA_RPC_URL, ca, 25);

    // Placeholder heuristics (swap with real features)
    const f = {
      lpThin: lp.lpUsd == null ? 0.5 : (lp.lpUsd < 15000 ? 0.95 : lp.lpUsd < 50000 ? 0.7 : 0.35),
      top10Concentration: 0.55,
      washFlow: 0.35,
      deployerClusterShare: 0.45,
      holderReshuffle: 0.4,
      freshWalletBurst: 0.4,
      volatilitySpike: 0.35
    };

    const { score, breakdown } = computeRedFlagIndex(f);
    const note = buildRiskNote({ ca, score, breakdown, context: { lpUsd: lp.lpUsd, top10Pct: null } });

    const auditPath = persistAudit({
      ts: nowIso(),
      ca,
      features: f,
      lp,
      holders_meta: { count: holders.holders?.length || 0, limit: holders.limit },
      score,
      breakdown,
      note
    });

    return res.json({ ok:true, ca, score, level: note.level, note, breakdown, audit: auditPath });
  } catch(e){
    return res.status(500).json({ ok:false, error: e?.message || String(e) });
  }
});

app.listen(PORT, ()=>console.log(`Nosferatu API listening on :${PORT}`));

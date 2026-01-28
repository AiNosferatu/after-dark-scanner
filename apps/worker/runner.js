const fs = require("fs");
const path = require("path");

function sleep(ms){ return new Promise(r=>setTimeout(r, ms)); }

async function getNewCandidatesStub(){
  // Replace with Dexscreener latest pairs / Helius stream / your feed
  return [];
}

async function main(){
  console.log("Nosferatu worker started.");
  while(true){
    const cands = await getNewCandidatesStub();
    if(cands.length){
      const out = path.join(process.cwd(), "data", "worker.log");
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.appendFileSync(out, `[${new Date().toISOString()}] ${JSON.stringify(cands)}\n`);
      console.log("Logged candidates:", cands.length);
    }
    await sleep(5000);
  }
}

main().catch(e=>{ console.error(e); process.exit(1); });

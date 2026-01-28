function bucket(score){ if(score>=8) return "HIGH"; if(score>=5) return "MED"; return "LOW"; }

function buildRiskNote({ ca, score, breakdown, context = {} }){
  const level = bucket(score);
  const topDrivers = [...breakdown].sort((a,b)=>b.points-a.points).slice(0,3);
  const bullets = topDrivers.map(d=>`- ${d.key}: ${d.why}`).join("\n");

  const short =
    level==="HIGH" ? `Red Flag Index ${score}/10. Thin LP + concentration risk. Size small, respect slippage.` :
    level==="MED"  ? `Red Flag Index ${score}/10. Mixed structure — check LP + holder map before sizing.` :
                     `Red Flag Index ${score}/10. Cleaner structure than average — still verify LP/holders.`;

  const lines = [
    `CA: ${ca}`,
    `Risk: ${level} (${score}/10)`,
    context.lpUsd ? `LP (USD): ~$${context.lpUsd}` : null,
    context.top10Pct != null ? `Top10 concentration: ~${context.top10Pct}%` : null,
    "",
    "Top drivers:",
    bullets,
    "",
    "Interpretation:",
    "Treat this as a risk note, not a greenlight. If LP thins out or concentration increases, invalidate the note."
  ].filter(Boolean);

  return { short, long: lines.join("\n"), level };
}

module.exports = { buildRiskNote };

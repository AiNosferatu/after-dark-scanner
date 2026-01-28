const { buildRiskNote } = require("./riskNote");

/**
 * Builds a compact human note for social posting.
 * Keep it short, avoid hype: this is a risk note, not a call.
 */
function generateNote({ score, flags = [], breakdown = [], features = {} }) {
  const ctx = {
    lpUsd: features.lpF?.lpDepthUsd ? Math.round(features.lpF.lpDepthUsd) : null,
    top10Pct: features.concF?.top10Pct ?? null,
  };

  const note = buildRiskNote({
    ca: "(hidden)",
    score,
    breakdown: breakdown.length ? breakdown : flags.map(f => ({ key: f, points: 1, why: f.replaceAll("_", " ") })),
    context: ctx,
  });

  // Social-friendly one-liner
  const oneLiner =
    score >= 8 ? `Red Flag Index ${score}/10: exit risk elevated. Thin LP + concentration can snap fast.` :
    score >= 5 ? `Red Flag Index ${score}/10: mixed structure. Check LP depth + holder map before sizing.` :
                 `Red Flag Index ${score}/10: cleaner structure than average — still verify LP + holders.`;

  return {
    oneLiner,
    short: note.short,
    long: note.long,
    level: note.level,
    flags,
  };
}

module.exports = { generateNote };

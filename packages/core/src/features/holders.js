/**
 * Holder concentration + reshuffle heuristics.
 */

function pct(n) {
  return Math.round(n * 10000) / 100; // 2 decimals
}

/**
 * @param {{holders:Array<{address:string, pct:number}>}} snapshot
 */
function concentrationFeatures(snapshot = {}) {
  const holders = Array.isArray(snapshot.holders) ? snapshot.holders : [];
  const top10 = holders.slice(0, 10).reduce((a, h) => a + Number(h.pct || 0), 0);
  const top25 = holders.slice(0, 25).reduce((a, h) => a + Number(h.pct || 0), 0);

  const flags = [];
  if (top10 >= 0.35) flags.push("top10_high");
  if (top10 >= 0.50) flags.push("top10_extreme");
  if (top25 >= 0.65) flags.push("top25_high");

  return {
    top10Pct: pct(top10),
    top25Pct: pct(top25),
    flags,
  };
}

/**
 * Reshuffle detection: compares two snapshots and counts how much of top holders
 * "rotated" into new addresses (rough proxy for splitting).
 * @param {object} prev
 * @param {object} next
 */
function reshuffleFeatures(prev = {}, next = {}) {
  const prevTop = new Set((prev.holders || []).slice(0, 25).map(h => h.address));
  const nextTop = new Set((next.holders || []).slice(0, 25).map(h => h.address));

  if (prevTop.size === 0 || nextTop.size === 0) {
    return { churn: 0, flags: [] };
  }

  let overlap = 0;
  for (const a of nextTop) if (prevTop.has(a)) overlap++;

  const churn = 1 - overlap / nextTop.size;

  const flags = [];
  if (churn > 0.45) flags.push("top25_reshuffle_high");
  if (churn > 0.65) flags.push("top25_reshuffle_extreme");

  return { churn, flags };
}

module.exports = {
  concentrationFeatures,
  reshuffleFeatures,
};

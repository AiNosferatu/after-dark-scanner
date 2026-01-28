/**
 * Liquidity / slippage heuristics.
 * These are deliberately simple + explainable (v0).
 */

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

/**
 * Rough constant-product slippage estimate given pool reserves.
 * @param {number} reserveUsd - total pool reserves in USD (both sides combined)
 * @param {number} orderUsd - order size in USD
 * @returns {number} slippagePct (0..1)
 */
function estimateSlippagePct(reserveUsd, orderUsd) {
  if (!Number.isFinite(reserveUsd) || reserveUsd <= 0) return 1;
  if (!Number.isFinite(orderUsd) || orderUsd <= 0) return 0;

  // In a balanced pool, a buy of size x moves price ~ x/(reserve)
  // This is a crude proxy, good enough for an "exit risk" note.
  const pct = orderUsd / reserveUsd;
  return clamp(pct, 0, 1);
}

/**
 * Exit risk score contribution from liquidity.
 * @param {object} lp
 * @param {number} lp.reserveUsd
 * @param {number} lp.volume24hUsd
 * @returns {{lpDepthUsd:number, lpToVol:number, slippage1k:number, slippage5k:number, flags:string[]}}
 */
function liquidityFeatures(lp = {}) {
  const reserveUsd = Number(lp.reserveUsd || 0);
  const volume24hUsd = Number(lp.volume24hUsd || 0);

  const lpToVol = volume24hUsd > 0 ? reserveUsd / volume24hUsd : 0;

  const slippage1k = estimateSlippagePct(reserveUsd, 1000);
  const slippage5k = estimateSlippagePct(reserveUsd, 5000);

  const flags = [];
  if (reserveUsd > 0 && reserveUsd < 15000) flags.push("thin_lp");
  if (lpToVol > 0 && lpToVol < 0.08) flags.push("lp_low_vs_volume");
  if (slippage1k > 0.08) flags.push("slippage_1k_high");
  if (slippage5k > 0.20) flags.push("slippage_5k_extreme");

  return {
    lpDepthUsd: reserveUsd,
    lpToVol,
    slippage1k,
    slippage5k,
    flags,
  };
}

module.exports = {
  estimateSlippagePct,
  liquidityFeatures,
};

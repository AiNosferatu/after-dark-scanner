/**
 * Simple flow / wash-like looping detection.
 */

function flowFeatures(txs = []) {
  const list = Array.isArray(txs) ? txs : [];

  const buyers = new Set();
  const sellers = new Set();
  let buyCount = 0;
  let sellCount = 0;

  // Expected tx shape: { side: 'buy'|'sell', wallet: '...' }
  for (const t of list) {
    const side = (t.side || '').toLowerCase();
    const w = t.wallet;
    if (!w) continue;

    if (side === 'buy') { buyCount++; buyers.add(w); }
    if (side === 'sell') { sellCount++; sellers.add(w); }
  }

  const uniqueBuyers = buyers.size;
  const uniqueSellers = sellers.size;
  const txCount = buyCount + sellCount;

  // Looping proxy: many txs, few unique wallets
  const walletDensity = txCount > 0 ? (uniqueBuyers + uniqueSellers) / txCount : 0;

  const flags = [];
  if (txCount >= 200 && walletDensity < 0.35) flags.push("looping_suspected");
  if (txCount >= 500 && walletDensity < 0.25) flags.push("looping_high");

  return {
    txCount,
    buyCount,
    sellCount,
    uniqueBuyers,
    uniqueSellers,
    walletDensity,
    flags,
  };
}

module.exports = { flowFeatures };

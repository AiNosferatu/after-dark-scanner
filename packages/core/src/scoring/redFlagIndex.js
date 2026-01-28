function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }
function weightedSum(items){ return items.reduce((a,b)=>a + b.w*b.v, 0); }

function computeRedFlagIndex(f){
  const features = {
    lpThin: f.lpThin ?? 0.5,
    top10Concentration: f.top10Concentration ?? 0.5,
    freshWalletBurst: f.freshWalletBurst ?? 0.4,
    holderReshuffle: f.holderReshuffle ?? 0.4,
    washFlow: f.washFlow ?? 0.3,
    deployerClusterShare: f.deployerClusterShare ?? 0.4,
    volatilitySpike: f.volatilitySpike ?? 0.3
  };

  const raw = weightedSum([
    { w: 0.22, v: features.lpThin },
    { w: 0.22, v: features.top10Concentration },
    { w: 0.14, v: features.washFlow },
    { w: 0.12, v: features.deployerClusterShare },
    { w: 0.10, v: features.holderReshuffle },
    { w: 0.10, v: features.freshWalletBurst },
    { w: 0.10, v: features.volatilitySpike }
  ]);

  // Map to 0..10 (1 decimal)
  const score = clamp(Math.round(raw * 100) / 10, 0, 10);

  const breakdown = [
    { key: "lpThin", points: +(features.lpThin * 2.2).toFixed(2), why: "Thin LP increases slippage and exit risk." },
    { key: "top10Concentration", points: +(features.top10Concentration * 2.2).toFixed(2), why: "High concentration = single decision away from chaos." },
    { key: "washFlow", points: +(features.washFlow * 1.4).toFixed(2), why: "Looping flow can fake volume and trap entries." },
    { key: "deployerClusterShare", points: +(features.deployerClusterShare * 1.2).toFixed(2), why: "Deployer-linked dominance increases coordination risk." },
    { key: "holderReshuffle", points: +(features.holderReshuffle * 1.0).toFixed(2), why: "Rapid reshuffles often precede sharp reversals." },
    { key: "freshWalletBurst", points: +(features.freshWalletBurst * 1.0).toFixed(2), why: "Fresh-wallet bursts can be organic or engineered; needs context." },
    { key: "volatilitySpike", points: +(features.volatilitySpike * 1.0).toFixed(2), why: "Violent spikes widen spread and reduce clean execution." }
  ];

  return { score, breakdown };
}

module.exports = { computeRedFlagIndex };

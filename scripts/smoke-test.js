const { computeRedFlagIndex, buildRiskNote } = require("../packages/core/src");

const { score, breakdown } = computeRedFlagIndex({
  lpThin: 0.8,
  top10Concentration: 0.7,
  washFlow: 0.4,
  deployerClusterShare: 0.5,
  holderReshuffle: 0.3,
  freshWalletBurst: 0.2,
  volatilitySpike: 0.6
});

const note = buildRiskNote({ ca: "TEST_CA", score, breakdown });
console.log({ score, level: note.level, short: note.short });

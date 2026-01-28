const { liquidityFeatures } = require("../features/liquidity");
const { concentrationFeatures, reshuffleFeatures } = require("../features/holders");
const { flowFeatures } = require("../features/flow");
const { computeRedFlagIndex } = require("../scoring/redFlagIndex");
const { generateNote } = require("../notes/generateNote");

/**
 * Scan aggregator: merges raw inputs -> features -> score -> explainable note.
 *
 * @param {object} input
 * @param {object} input.lp
 * @param {object} input.holdersNow
 * @param {object} [input.holdersPrev]
 * @param {Array}  [input.txs]
 */
function scan(input = {}) {
  const lpF = liquidityFeatures(input.lp);
  const concF = concentrationFeatures(input.holdersNow);
  const reshF = input.holdersPrev ? reshuffleFeatures(input.holdersPrev, input.holdersNow) : { churn: 0, flags: [] };
  const flowF = flowFeatures(input.txs);

  const flags = [
    ...lpF.flags,
    ...concF.flags,
    ...reshF.flags,
    ...flowF.flags,
  ];

  const { score, breakdown } = computeRedFlagIndex({
    lpDepthUsd: lpF.lpDepthUsd,
    lpToVol: lpF.lpToVol,
    slippage1k: lpF.slippage1k,
    slippage5k: lpF.slippage5k,
    top10Pct: concF.top10Pct,
    top25Pct: concF.top25Pct,
    reshuffleChurn: reshF.churn,
    walletDensity: flowF.walletDensity,
    flags,
  });

  const note = generateNote({ score, flags, breakdown, features: { lpF, concF, reshF, flowF } });

  return {
    score,
    breakdown,
    flags,
    features: { lpF, concF, reshF, flowF },
    note,
  };
}

module.exports = { scan };

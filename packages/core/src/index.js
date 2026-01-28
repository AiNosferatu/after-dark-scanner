const { computeRedFlagIndex } = require('./scoring/redFlagIndex');
const { buildRiskNote } = require('./notes/riskNote');
module.exports = { computeRedFlagIndex, buildRiskNote };

// v0.3 exports
module.exports.scan = require('./pipeline/scan').scan;

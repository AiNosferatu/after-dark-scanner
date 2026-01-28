async function fetchTokenSupply(){ return { supply:null, decimals:null }; }
async function fetchTopHoldersApprox(_rpcUrl,_mint,limit=25){ return { holders:[], limit }; }
module.exports={ fetchTokenSupply, fetchTopHoldersApprox };

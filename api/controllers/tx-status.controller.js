'use strict';

const ethers = require('ethers');
const { InfuraProvider } = require('ethers/providers');
const provider = new InfuraProvider('rinkeby', process.env.INFURA_API_KEY);
// const provider = new ethers.providers.JsonRpcProvider(`https://polygon-mainnet.infura.io/v3/74011b23ab5543ac90440857a953709a`);
// const provider = new ethers.providers.JsonRpcProvider(`https://polygon-mumbai.infura.io/v3/74011b23ab5543ac90440857a953709a`);

exports.get = async (req, res, next) => {
    try {
        const txHash = req.params.hash;
        if(txHash == "") {
            res.status(400).send({ 
                success: false,
                code: 400,
                message: 'Empty tx hash.' 
            });
        }
        if (typeof (txHash) !== 'string' || !txHash.match(/^0x[0-9A-Fa-f]/)) {
            res.status(400).send({ 
                success: false,
                code: 400,
                message: 'Invalid tx hash.' 
            });
        } 
        const result = await provider.getTransaction(txHash);
        console.log(result)
        let status;
        if (result) {
            if (result.confirmations) {
                status = "complete";
            } else {
                status = "pending";
            }
        } else {
            res.status(400).send({ 
                success: false,
                code: 400,
                message: 'Tx not found.' 
            });
        }
        res.status(200).send({ 
            success: true,
            code: 200,
            status: status,
            link: "https://rinkeby.etherscan.io/tx/" + txHash,
            data: result
        });
    } catch (err) {
        res.status(500).send({ 
            success: false,
            code: 500, 
            message: 'internal error', 
            error: err.message 
        });
    }  
};
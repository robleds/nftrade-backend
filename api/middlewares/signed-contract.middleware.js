const connectToContract = require('../services/contract.service');
const { fromPrivateKey } = require('../services/wallet.service');
const ethers = require('ethers');

require('dotenv').config();

function useContract(address) {
  return async function useSignedContract(req, res, next) {
    try {
      let privateKey;
      if (!req.body.privateKey) {
        privateKey = process.env.PRIVATE_KEY;
      } else {
        privateKey = req.body.privateKey;
      }
      if (privateKey == "") {
        res.status(400).send({
          success: false,
          code: "400",
          message: "Private Key is required"
        });
      }
      if (typeof (privateKey) !== 'string' || privateKey.toString().length !== 64) {
        res.status(400).send({
          success: false,
          code: "400",
          message: "Invalid Private Key"
        });
      }
      if (!privateKey)
        throw new Error('you must be send the private key to sign transaction ;)');
      const signer = await fromPrivateKey(privateKey);
      req.contract = await connectToContract(address);
      req.contract = req.contract.connect(signer);
      next();
    } catch (err) {
      res.status(500).send({
        success: false,
        code: "500",
        message: 'middleware error',
        error: err.message,
      });
    }
  };
}

module.exports = useContract;
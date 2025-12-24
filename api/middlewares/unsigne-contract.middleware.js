const connectToContract = require('../services/contract.service');

function useContract(address) {
  return async function useUnsigneContract(req, res, next) {
    try {
      req.contract = await connectToContract(address);
      next();
    } catch (err) {
      res.status(500).send({
        success: false, 
        message: 'middleware error',
        error: err.message,
      });
    }
  };
}

module.exports = useContract;
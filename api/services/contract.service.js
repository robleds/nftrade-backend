const { Contract } = require('ethers');
const instanceProvider = require('./provider.service');
const tokenContract = require('../contracts/tokenContract.json');
const factoryContract = require('../contracts/TupplaWalletFactory.json');

require('dotenv').config();

async function connectToContract(address) {

    const contractAddress = address;

    let contractABI = tokenContract;

    if (address === process.env.FACTORY) {
        contractABI = factoryContract;
    }

    const contract = new Contract(contractAddress, contractABI, await instanceProvider());

    console.log(contract, 'contract connected')

    return contract;
}

module.exports = connectToContract;
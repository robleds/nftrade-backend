const Migrations = artifacts.require("NFTrade");

require('dotenv').config();

const tokenName = process.env.TOKEN_NAME;
const tokenSymbol = process.env.TOKEN_SYMBOL;
const baseTokenURI = process.env.BASE_URI;

module.exports = function (deployer) {
  deployer.deploy(Migrations, tokenName, tokenSymbol, baseTokenURI);
};
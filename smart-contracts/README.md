# ERC-721 Token

This is an example in solidity language of an implementation of ERC-721 standard Non Fungible Ethereum Token.

This implementation can be used in Ethereum Mainet, Testnets, Layers 2 (Polygon, Arbitrium, etc.) and Hyperledger Besu (DLT)

## ERC-721

ERC-721 is a standard interface for non-fungible tokens. 

More Information about Solidity Language and ERC-721 Standard:

- [Solidity](https://solidity.readthedocs.io/en/v0.8.0/): `v0.8.0`
- [ERC-721](https://eips.ethereum.org/EIPS/eip-721)

## ERC-721 Methods

This implementation is based on Open Zeppellin ERC-721 libraries.

To see all methods access:

- [OpenZeppelin-ERC-721](https://docs.openzeppelin.com/contracts/3.x/api/token/erc721)

## NFTrade preset

The smart-contract `preset/NFToken.sol` implement an ERC-721 token with context, access control, enumerable, pausable, mintable and burnable modules.

To use this preset, just deploy the preset/NFToken.sol on some network.

## Requeriments to run this repositorie

- [Node.js](https://nodejs.org/download/release/latest-v10.x/): `>=10.0.0`
- [Truffle](https://www.trufflesuite.com/truffle): `v5.1.9`

## Usage

Clone or donwload this repositorie.

Go to path and run on terminal:

```sh
npm install
```
After running, all dependecies will be downloaded.

### Compile contracts

```sh
truffle compile
```

After running, contract information &mdash; including ABI &mdash; will be available at the `build/contracts/` directory.

The ABIs of smart contracts can be used to build bridges and calleable functions to the frontend or backend using libraries like web3js or ethersjs.

### Run tests on Truffle (Under Development)

This contract can be fully tested with truffle.

You can run tests which can be found in the test directory `/test` runing on terminal:

```sh
truffle test
```

Or run tests within a specific file:

```sh
truffle test <file_path>
```

### Run migration and deploy contracts

Create .env file on root with:

```
MNENOMIC = // Your metamask's wallet recovery words
INFURA_API_KEY = // Your Infura API Key after its registration
TOKEN_NAME = 'NFT Example'
TOKEN_SYMBOL = 'NFT'
BASE_URI = 'example'
```
Run migrate command

```sh
truffle migrate --network <network_name>
```

Before run migrate command make sure the wallet that you select for deploy has enough funds for the gas of the transactions.

Contract address and transaction ID will be shown on screen.

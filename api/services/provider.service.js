const ethers = require('ethers');
const { InfuraProvider } = require('ethers/providers');

require('dotenv').config();

const networkIdToNameMap = {
    1: 'mainnet',
    3: 'ropsten',
    4: 'rinkeby',
    42: 'kovan',
    137: 'polygon',
    1001: 'development',
    80001: 'mumbai'
};

async function instanceProvider() {
    console.log('start')
    let provider;
    const networkName = networkIdToNameMap[process.env.NETWORK_ID];

    switch (networkName) {
        case 'development':
            provider = new ethers.providers.JsonRpcProvider(`http://localhost:8545`);
            break;
        case 'mumbai':
             provider = new ethers.providers.JsonRpcProvider(`https://polygon-mumbai.infura.io/v3/74011b23ab5543ac90440857a953709a`);
             break;
        case 'polygon':
            provider = new ethers.providers.JsonRpcProvider(`https://polygon-mainnet.infura.io/v3/74011b23ab5543ac90440857a953709a`);
            break;
        default:
            provider = new InfuraProvider(networkName, process.env.INFURA_API_KEY);
    }

    console.log(provider, 'provider connected')

    return provider;
};

module.exports = instanceProvider;
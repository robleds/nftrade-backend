'use strict';

const express = require('express');
const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerDoc = require('./swagger-doc.json');

//Database
const mongoose = require('mongoose');
mongoose.Promise = global.Promise;
mongoose.connect('mongodb://localhost:27017/nftrade-database', {
  useNewUrlParser: true,
  user: process.env.DB_USER,
  pass: process.env.DB_PASS,
  useFindAndModify: false
}).then(() => {
    console.log('Database Connected')
  },
  error => {
    console.log('Could not connected to Database : ' + error)
  }
)

//Routes
const mainRoute = require('./routes/main.route');
const registerUser = require('./routes/register.route');
const loginUser = require('./routes/login.route');
const generateEthWallet = require('./routes/generate-eth-wallet.route');
const generateContractWallet = require('./routes/generate-contract-wallet.route');
const getContractWalletAddress = require('./routes/get-contract-wallet-address.route');
const balance = require('./routes/balance.route');
const owner = require('./routes/owner.route');
const approve = require('./routes/approve.route');
const transfer = require('./routes/transfer.route');
const mint = require('./routes/mint.route');
const burn = require('./routes/burn.route');
const txStatus = require('./routes/tx-status.route');
// const tokenInfo = require('./routes/token-info.route');

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, x-access-token');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});

// JWT auth
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1].slice(1,-1);
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401);
    }
  }

// Controllers
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDoc));
app.use('/', mainRoute);
app.use('/register', registerUser);
app.use('/login', loginUser);
app.use('/generate-eth-wallet', generateEthWallet);
app.use('/generate-contract-wallet', generateContractWallet);
app.use('/get-contract-wallet-address', getContractWalletAddress);
app.use('/balance', balance);
app.use('/owner', owner);
app.use('/approve', approve);
app.use('/transfer', transfer);
app.use('/mint', mint);
app.use('/burn', burn);
app.use('/tx-status', txStatus);
// app.use('/token-info', tokenInfo);

module.exports = app;
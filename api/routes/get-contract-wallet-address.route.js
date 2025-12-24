'use strict';

const express = require('express');
const router = express.Router();

require('dotenv').config();

const useContract = require('../middlewares/unsigne-contract.middleware');

const controller = require('../controllers/get-contract-wallet-address.controller');

const contractUnsigned = useContract(process.env.FACTORY);

router.get('/:userId', [contractUnsigned], controller.get);

module.exports = router;
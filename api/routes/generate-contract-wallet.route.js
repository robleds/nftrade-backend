'use strict';

const express = require('express');
const router = express.Router();

require('dotenv').config();

const useSignedContract = require('../middlewares/signed-contract.middleware');

const controller = require('../controllers/generate-contract-wallet.controller');

const contractSigned = useSignedContract(process.env.FACTORY);

router.post('/', [contractSigned], controller.post);

module.exports = router;
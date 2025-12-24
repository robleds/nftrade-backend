'use strict';

const express = require('express');
const router = express.Router();

require('dotenv').config();

const useUnsignedContract = require('../middlewares/unsigne-contract.middleware');

const controller = require('../controllers/balance.controller');

const contractUnsigned = useUnsignedContract(process.env.TOKEN);

router.get('/:address', [contractUnsigned], controller.get);

module.exports = router;
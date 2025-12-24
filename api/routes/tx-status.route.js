'use strict';

const express = require('express');
const router = express.Router();

require('dotenv').config();

const controller = require('../controllers/tx-status.controller');

router.get('/:hash', controller.get);

module.exports = router;
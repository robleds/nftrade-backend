'use strict';

require('dotenv').config();

const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
let User = require('../model/User');

router.post('/', async (req, res) => {
    await User.findOne({ username: req.body.username }, (error, user) => {
        if (user === null) {
            return res.status(400).send({
                message: "user not found."
            });
        }
        else {
            if (user.validPassword(req.body.password)) {
                const accessToken = jwt.sign({ username: user.username }, accessTokenSecret, { expiresIn: '1440m' });
                return res.status(201).send({
                    username: user.username,
                    token: accessToken
                })
            }
            else {
                return res.status(400).send({
                    message: "Wrong Password"
                });
            }
        }
    })
});

module.exports = router;
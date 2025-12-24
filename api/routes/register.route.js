'use strict';

require('dotenv').config();

const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
const User = require('../model/User');

router.post('/', (req, res) => {
    let newUser = new User();
    newUser.username = req.body.username;
    newUser.setPassword(req.body.password);
    newUser.save((err, user) => {
        if (err) {
            return res.status(400).send({
                message: err
            });
        }
        else {
            const accessToken = jwt.sign({ username: user.username }, accessTokenSecret, { expiresIn: '1440m' });
            return res.status(201).send({
                username: user.username,
                token: accessToken
            });
        }
    });
});

module.exports = router;
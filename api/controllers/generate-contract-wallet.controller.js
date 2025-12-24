'use strict';

require('dotenv').config();

exports.post = async (req, res, next) => {

    try {
        const controller = process.env.CONTROLLER;
        const user = req.body.userId;
        if (user == "") {
            res.status(400).send({
                success: false,
                code: "400",
                errors: [{ "message": "user is required" }]
            });
        }
        const generate = await req.contract.CreateWallet(controller, user);
        res.status(200).send({
            success: true,
            code: "200",
            message: 'Sucess!',
            hash: generate.hash,
            link: "https://rinkeby.etherscan.io/tx/" + generate.hash
        });
    } catch (err) {
        res.status(500).send({
            success: false,
            code: "500",
            message: 'internal error',
            error: err.message
        });
    }
};
'use strict';

exports.post = async (req, res, next) => {

    try {
        const tokenId = req.body.tokenId;
        if (tokenId == "") {
            res.status(400).send({
                success: false,
                code: "400",
                message: 'TokenId is empty.'
            });
        }
        const burn = await req.contract.burn(tokenId);
        res.status(200).send({
            success: true,
            code: "200",
            message: 'Success!',
            hash: burn.hash,
            link: "https://rinkeby.etherscan.io/tx/" + burn.hash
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
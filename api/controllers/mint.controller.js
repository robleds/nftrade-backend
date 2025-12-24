'use strict';

exports.post = async (req, res, next) => {

    try {
        const address = req.body.to;
        if (address == "") {
            res.status(400).send({
                success: false,
                code: "400",
                message: 'Destination wallet address is empty.'
            });
        }
        if (typeof (address) !== 'string' || !address.match(/^0x[0-9A-Fa-f]{40}$/)) {
            res.status(400).send({
                success: false,
                code: "400",
                message: 'Destination wallet address is invalid.'
            });
        }
        const mint = await req.contract.mint(address);
        res.status(200).send({
            success: true,
            code: "200",
            message: 'Success!',
            hash: mint.hash,
            link: "https://rinkeby.etherscan.io/tx/" + mint.hash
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
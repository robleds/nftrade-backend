'use strict';

exports.get = async (req, res, next) => {
    try {
        const user = req.params.userId;
        if(user == "") {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'User Id is empty.' 
            });
        }
        const getWallet = await req.contract.getWallet(user);
        res.status(200).send({ 
            success: true, 
            code: "200" , 
            message: 'Success!', 
            address: getWallet.walletAddress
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
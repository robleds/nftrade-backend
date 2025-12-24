'use strict';

exports.get = async (req, res, next) => {
    try {
        const tokenId = req.params.tokenId;
        if(tokenId == "") {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Token Id is empty.' 
            });
        }
        const owner = await req.contract.owner(tokenId);
        res.status(200).send({ 
            success: true, 
            code: "200" , 
            message: 'Success!', 
            owner: owner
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
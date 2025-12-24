'use strict';

exports.get = async (req, res, next) => {
    try {
        const address = req.params.address;
        if(address == "") {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Smart Contract address is empty.' 
            });
        }
        if (typeof (address) !== 'string' || !address.match(/^0x[0-9A-Fa-f]{40}$/)) {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Wallet address is invalid.' 
            });
        } 
        const balanceOf = await req.contract.balanceOf(address);
        let resultBalance = balanceOf.toNumber();
        res.status(200).send({ 
            success: true, 
            code: "200" , 
            message: 'Success!', 
            balance: resultBalance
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
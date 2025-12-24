'use strict';

exports.post = async (req, res, next) => {

    try {
        const sender = req.body.sender;
        const reciever = req.body.to;
        const tokenId = req.body.tokenId;

        if(reciever == "") {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Destination wallet reciever is empty.' 
            });
        }
        if (typeof (reciever) !== 'string' || !reciever.match(/^0x[0-9A-Fa-f]{40}$/)) {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Destination wallet reciever is invalid.' 
            });
        }
        if(sender == "") {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Sender wallet reciever is empty.' 
            });
        }
        if (typeof (sender) !== 'string' || !sender.match(/^0x[0-9A-Fa-f]{40}$/)) {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: "Sender wallet address is invalid." 
            });
        }  
        if(tokenId == "" || tokenId == null) {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'tokenId is empty.' 
            });
        }
        const owner = await req.contract.ownerOf(sender);
        if (owner == null) {
            res.status(400).send({ 
                success: false, 
                code: "400", 
                message: 'Sender is not owner.' 
            });
        } else { 
            const transfer = await req.contract.transferFrom(sender, reciever, tokenId);
            res.status(200).send({ 
                success: true, 
                code: "200" , 
                message: 'Sucess!', 
                hash: transfer.hash,
                link: "https://rinkeby.etherscan.io/tx/" + transfer.hash  
            });
        }
    } catch (err) {
        res.status(500).send({ 
            success: false,
            code: "500" , 
            message: 'internal error', 
            error: err.message 
        });
    }
};
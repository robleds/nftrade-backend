db.createUser(
    {
        user: "admin",
        pwd: "Passw0rd",
        roles: [
            {
                role: "readWrite",
                db: "nftrade-database"
            }
        ]
    }
);
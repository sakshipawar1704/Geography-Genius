const ensureAuthenticated = require('../Middlewares/Auth');


const express = require('express');
const router = express.Router();


router.get('/', ensureAuthenticated, (req, res) => {
    console.log('----Logged in user Details----',req.user);
    res.status(200).json([
        {
            name: "mobile",
            price: 10000
        },
        {
            name: "TV",
            price: 20000
        }
    ])
});

module.exports = router;

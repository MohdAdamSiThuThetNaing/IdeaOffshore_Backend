const express = require("express");
const router = express.Router();
const BalanceController = require("../controllers/BalanceController");
const user_jwt = require("../middlewares/user_jwt");

router.get(
    "/total_balance", 
    user_jwt,
    BalanceController.balance
);

module.exports = router;

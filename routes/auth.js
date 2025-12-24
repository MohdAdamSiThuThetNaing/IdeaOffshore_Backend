const express = require("express");
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const LoginController = require("../controllers/AuthController");
const owner_jwt = require("../middlewares/owner_jwt");

router.post(
    "/login", 
    LoginController.login
);

router.post(
    "/qr_confirm", 
    user_jwt, 
    LoginController.qr_confirm
);

router.post(
    "/owner_login", 
    LoginController.owner_login
);

router.post(
    "/qr_confirm_owner", 
    owner_jwt, 
    LoginController.qr_confirm_owner
);

module.exports = router;

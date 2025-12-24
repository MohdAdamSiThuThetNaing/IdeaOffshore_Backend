const express = require("express");
const {
  getRoles,
  getRolesByUserId,
} = require("../controllers/RolesController");
const user_jwt = require("../middlewares/user_jwt");
const validateRequest = require("../middlewares/validate_request");
const { userIdParam } = require("../schema/user.schema");

const router = express.Router();

router.get(
  "/", 
  [user_jwt],
  getRoles
);

router.get(
  "/by-user/:userId",
  [validateRequest(userIdParam), user_jwt],
  getRolesByUserId
);

module.exports = router;

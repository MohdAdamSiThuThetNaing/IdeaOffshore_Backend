const express = require("express");
const {
  assignEmployee,
  getEmployees,
  getEmployee,
  getUserByName,
  getUserByName_Admin,
  updateEmployee,
  deleteUser,
} = require("../controllers/UserController");
const user_jwt = require("../middlewares/user_jwt");
const validateRequest = require("../middlewares/validate_request");
const {
  assignUserSchema,
  userIdParam,
  updateUserSchema,
} = require("../schema/user.schema");

const router = express.Router();

router.post(
  "/", 
  [validateRequest(assignUserSchema), user_jwt], 
  assignEmployee
);

router.patch(
  "/:userId",
  [validateRequest(updateUserSchema), user_jwt],
  updateEmployee
);

router.get(
  "/", 
  [user_jwt], 
  getEmployees
);

router.get(
  "/query/by-name",
  [user_jwt], 
  getUserByName
);

router.get(
  "/query/by-name-admin",
  [user_jwt], 
  getUserByName_Admin
);

router.get(
  "/:userId", 
  [validateRequest(userIdParam), user_jwt], 
  getEmployee
);

router.delete(
  "/:userId", 
  [validateRequest(userIdParam), user_jwt], 
  deleteUser
);

module.exports = router;

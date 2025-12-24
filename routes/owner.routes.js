const express = require("express");
const {
  createOwner,
  updateOwner,
  getOwner,
  getOwners,
  deleteOwner,
  getOwner_availableCards,
  getOwner_availableCards_Admin,
  getOwnerByCode,
} = require("../controllers/OwnerController");
const user_jwt = require("../middlewares/user_jwt");
const validateRequest = require("../middlewares/validate_request");
const {
  createOwnerSchema,
  updateOwnerSchema,
  ownerIdParam,
} = require("../schema/owner.schema");

const router = express.Router();

router.post(
  "/", 
  [validateRequest(createOwnerSchema), user_jwt], 
  createOwner
);

router.patch(
  "/:ownerId",
  [validateRequest(updateOwnerSchema), user_jwt],
  updateOwner
);

router.get(
  "/:ownerId", 
  [validateRequest(ownerIdParam), user_jwt], 
  getOwner
);

router.post(
  "/available_cards/:ownerId",
  [validateRequest(ownerIdParam)],
  getOwner_availableCards
);

router.post(
  "/available_cards_admin/:ownerId",
  [validateRequest(ownerIdParam)],
  getOwner_availableCards_Admin
);

router.get(
  "/", 
  [user_jwt], 
  getOwners
);

router.get(
  "/query/by-code", [user_jwt], 
  getOwnerByCode
);

router.delete(
  "/:ownerId",
  [validateRequest(ownerIdParam), user_jwt],
  deleteOwner
);

module.exports = router;

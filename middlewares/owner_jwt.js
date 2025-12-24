const models = require("../models");
const Owner = models.Owner;
const jwt = require("jsonwebtoken");
const errorResponse = require("../utils/errorResponse");

const owner_jwt = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) return errorResponse(res, "你的店铺已被停止");

  const owner_token = authHeader.split(" ")[1];
 
  jwt.verify(
    owner_token,
    process.env.ACCESS_TOKEN_SECRET,
    async (err, owner) => {
      if (err) return errorResponse(res, "你的店铺已被停止");

      const existingOwner = await Owner.findOne({
        where: { id: owner.id },
        raw: true,
      });

      if (existingOwner?.status) return errorResponse(res, "你的店铺已被停止");

      req.owner = owner;
      next();
    }
  );

  // next();
};

module.exports = owner_jwt;

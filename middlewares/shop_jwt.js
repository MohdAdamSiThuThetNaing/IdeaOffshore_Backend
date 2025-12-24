const models = require("../models");
const Shop = models.Shop;
const jwt = require("jsonwebtoken");
const errorResponse = require("../utils/errorResponse");

const shop_jwt = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) return errorResponse(res, "你的店铺已被停止");

  const shop_token = authHeader.split(" ")[1];

  jwt.verify(shop_token, process.env.ACCESS_TOKEN_SECRET, async (err, shop) => {

    if (err) return errorResponse(res, "你的店铺已被停止");

    const existingShop = await Shop.findOne({
      where: { id: shop.id },
      raw: true,
    });

    if (existingShop?.status) return errorResponse(res, "你的店铺已被停止");

    req.shop = shop;
    next();
  });

  // next();
};

module.exports = shop_jwt;

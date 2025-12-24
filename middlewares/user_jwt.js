const jwt = require("jsonwebtoken");
const errorResponse = require("../utils/errorResponse");

module.exports = function user_jwt(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) return errorResponse(res, "你的店铺已被停止");

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return errorResponse(res, "你的店铺已被停止");
    req.user = user;
    next();
  });

  // next();
};

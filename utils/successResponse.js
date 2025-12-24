module.exports = function successResponse(res, message, data) {
  return res.json({
    success: true,
    message: message || "检搜成功",
    data,
  });
};

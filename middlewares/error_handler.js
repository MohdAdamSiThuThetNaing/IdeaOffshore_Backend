/* eslint-disable no-unused-vars */
module.exports = function errorHandler(err, req, res, next) {
  const success = err.success;
  const message = err.message || "有步骤出现问题";

  return res.status(200).json({ success, message });
};

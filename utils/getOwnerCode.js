const { v4: uuidv4 } = require("uuid");

module.exports = function getOwnerCode() {
  return `${new Date().toISOString().substring(0, 10)}-OD-${uuidv4().substring(
    0,
    5
  )}`;
};

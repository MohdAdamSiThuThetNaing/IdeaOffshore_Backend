const { Op } = require("sequelize");
const moment = require("moment");

module.exports = (function () {
  const start = moment().utcOffset("+06:30").format("YYYY-MM-DD 00:00");  
  const end = moment().utcOffset("+06:30").format("YYYY-MM-DD 23:59");
  return {
    [Op.between]: [start, end],
  };
})();

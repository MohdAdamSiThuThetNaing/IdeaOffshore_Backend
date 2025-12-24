// const moment = require("moment");

// useless function
module.exports = (function currentDate() {
  // return moment(Date.now()).format("YYYY-MM-DD HH:mm:ss");
  return new Date().toISOString().slice(0, 19).replace("T", " ");
})();

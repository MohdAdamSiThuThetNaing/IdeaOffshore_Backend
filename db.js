const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "128.199.70.131",
  user: "hein",
  password: "aSGfeE12!Skn",
  database: "offshore",
});

module.exports = db;

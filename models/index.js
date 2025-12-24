const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const lodash = require("lodash");

const db = {};
const dbOptions = {
  port: process.env.DB_PORT,
  host: process.env.DB_HOST,
  dialect: process.env.DB_CONNECTION,
  timezone: process.env.TZ,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 1200000000,
    idle: 10000,
  },
};

const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  dbOptions
);
fs.readdirSync(__dirname)
  .filter((file) => file.indexOf(".") !== 0 && file !== "index.js")
  .forEach((file) => {
    const sModel = require(path.join(__dirname, file))(sequelize); //eslint-disable-line
    const model = sModel;
    model.sequelize = sequelize;
    db[model.name] = model;
  });

Object.keys(db)
  .map((name) => db[name])
  .filter((model) => model.associate)
  .forEach((model) => model.associate(db));

module.exports = lodash.extend(
  {
    sequelize,
    Sequelize,
  },
  db
);

const { QueryTypes } = require("sequelize");
const models = require("../models");
const Orders = models.Orders;

module.exports = async function getTotalBalanceForSingleShop(shopID) {
  const q_income = `select sum(income_balance) as income from orders
                    where shopID = ? and approved = 1`;

  const [{ income }] = await Orders.sequelize.query(q_income, {
    replacements: [shopID],
    type: QueryTypes.SELECT,
    raw: true,
  });

  const q_outcome = `select sum(outcome_balance) as outcome from orders
                    where shopID = ? and approved = 1`;

  const [{ outcome }] = await Orders.sequelize.query(q_outcome, {
    replacements: [shopID],
    type: QueryTypes.SELECT,
    raw: true,
  });

  return Number(income) - Number(outcome);
};

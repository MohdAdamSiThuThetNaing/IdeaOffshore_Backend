const handelError = require("../utils/handelError");
const models = require("../models");
const Role = models.Role;
const { get } = require("lodash");
const successResponse = require("../utils/successResponse");
const { QueryTypes } = require("sequelize");
const errorResponse = require("../utils/errorResponse");

exports.index = async function (req, res) {
  try {
    let results = await Role.findAll();
    return res.json({
      success: true,
      message: "Successful",
      data: results,
    });
  } catch (error) {
    return res.json({ success: false, message: error });
  }
};

exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.findAll({ raw: true });

    successResponse(res, null, roles);
  } catch (error) {
    handelError(res, "", error);
  }
};

exports.getRolesByUserId = async (req, res) => {
  try {
    const userId = get(req.params, "userId");

    const q = `select ur.*, r.* from user_role ur
    inner join role r
    on r.id = ur.roleID
    where ur.userID = ?`;

    const result = await Role.sequelize.query(q, {
      replacements: [userId],
      type: QueryTypes.SELECT,
    });

    successResponse(res, null, result);
  } catch (error) {
    handelError(res, "", error);
  }
};

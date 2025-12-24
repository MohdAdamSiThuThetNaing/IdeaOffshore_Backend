const { Console } = require("console");
const fs = require("fs");

module.exports = function errorResponse(res, message, error) {
  // make a new logger
  const myLogger = new Console({
    stdout: fs.createWriteStream("normal.txt"),
    stderr: fs.createWriteStream("error.txt"),
  });

  // myLogger.log("Normal");
  if (error?.name) {
    myLogger.error({
      name: error?.name,
      sqlMessage: error?.parent?.sqlMessage,
      sql: error?.parent?.sql,
    });
  } else myLogger.error(error);

  return res.json({
    success: false,
    message: message || "有步骤出现问题",
    error,
  });
};

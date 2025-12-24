const { post } = require("httpie");

module.exports =  async function callbackAPI(res, message, callbackUrl, amount, error) {

      let rest;
      if (callbackUrl) {
        rest = await post(callbackUrl, {
          body: {
            amount: amount,
          },
        });
      }

  return res.json({
    success: false,
    message: message || "有步骤出现问题",
    error,
    status: rest?rest.statusCode: 0,
    amount: amount,
  });
};
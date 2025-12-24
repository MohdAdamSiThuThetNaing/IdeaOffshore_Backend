const { object, string, array, number } = require("yup");

const messageId = {
  params: object({
    messageId: string().required(),
  }),
};

exports.sendMessageToShopsSchema = object({
  body: object({
    shops: array().required().min(1),
    subject: string().required(),
    messages: string().required(),
    userID: number().min(0),
  }),
});

exports.sendMessageToOwnerSchema = object({
  body: object({
    shopId: number().required().min(1),
    subject: string().required(),
    messages: string().required(),
  }),
});

exports.messageIdParma = object({ ...messageId });


{
  "USER_NOT_FOUND": "User not found.",
  "INVALID_PASSWORD": "The password you entered is incorrect.",
  "SERVER_ERROR": "Something went wrong. Please try again later."
}

{
  "USER_NOT_FOUND": "未找到用户。",
  "INVALID_PASSWORD": "您输入的密码不正确。",
  "SERVER_ERROR": "发生错误，请稍后再试。"
}

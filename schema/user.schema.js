const { object, string, array } = require("yup");

const userId = {
  params: object({
    userId: string().required(),
  }),
};

const payload = {
  body: object({
    username: string(),
    email: string().email().required(),
    phoneno: string().required(),
    password: string()
      .required()
      .min(6, "密码太短 - 最少应为 6 个字符.")
      .matches(
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
        "密码必须是强密码"
      ),
    roles: array().required().min(1),
    // shops: array().required().min(1),
  }),
};

exports.assignUserSchema = object({ ...payload });

exports.updateUserSchema = object({
  ...userId,
  body: object({
    username: string().required(),
    email: string().email().required(),
    phoneno: string().required(),
    password: string()
      .min(6, "密码太短 - 最少应为 6 个字符.")
      .matches(
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
        "密码必须是强密码"
      ),
    roles: array().required().min(1),
    // shops: array().required().min(1),
  }),
});

exports.userIdParam = object({ ...userId });

const { object, string, number } = require("yup");

const ownerId = {
  params: object({
    ownerId: string().required(),
  }),
};

const payload = {
  body: object({
    ownercode: string().required(),
    max_limit: number()
      .required()
      .min(0, "最大限制应大于 0")
      .typeError("最大限制应该是数字"),
    password: string()
      .required()
      .min(6, "密码太短 - 最少应为 6 个字符.")
      .matches(
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
        "密码必须是强密码"
      ),
  }),
};

exports.createOwnerSchema = object({ ...payload });

exports.updateOwnerSchema = object({
  ...ownerId,
  body: object({
    ownercode: string().required(),
    max_limit: number()
      .required()
      .min(0, "最大限制应大于 0")
      .typeError("最大限制应该是数字"),
    password: string()
      .min(6, "密码太短 - 最少应为 6 个字符.")
      .matches(
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
        "密码必须是强密码"
      ),
  }),
});

exports.ownerIdParam = object({ ...ownerId });

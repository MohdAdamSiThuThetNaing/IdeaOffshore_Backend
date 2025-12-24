const { object, number } = require("yup");

exports.updateShopOrderOwner = object({
  body: object({
    orderID: number()
      .required()
      .min(1, "订单ID 应大于 0")
      .typeError("订单ID 应该是数字"),
    ownerID: number()
      .required()
      .min(1, "所有者ID 应大于 0")
      .typeError("所有者ID 应该是数字"),
    card_owner_id: number()
      .required()
      .min(1, "卡商id 应该大于 0")
      .typeError("卡商id应该是数字"),
  }),
});

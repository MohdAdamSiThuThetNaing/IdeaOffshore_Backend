const { object, string, number } = require("yup");

exports.createReceiveOrder = object({
  body: object({
    orderno: string().required(),
    customer_name: string().required(),
    bank: string(),
    card_owner_id: number().required(),
    ownerID: number().required(),
    amount: number().required().min(0, "金额应大于 0"),
    shopID: number().required(),
  }),
});

exports.createTransferOrder = object({
  body: object({
    orderno: string().required(),
    customer_name: string().required(),
    customer_cardno: string().required(),
    amount: number().required().min(0, "金额应大于 0"),
    bank: string().required(),
    shopID: number().required(),
  }),
});

exports.create_shop_to_shop_schema = object({
  body: object({
    from_shopID: number().required(),
    amount: number().required(),
    shopID: number().required(),
  }),
});

const orderId = {
  params: object({
    orderId: string().required(),
  }),
};

exports.orderIdParam = object({ ...orderId });

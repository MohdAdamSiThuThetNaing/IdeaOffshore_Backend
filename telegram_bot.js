const { TelegramBot } = require("telegram-bot-nodejs");

const shop_bot = new TelegramBot(process.env.SHOP_BOT_TOKEN);
const owner_bot = new TelegramBot(process.env.OWNER_BOT_TOKEN);

module.exports = { shop_bot, owner_bot };

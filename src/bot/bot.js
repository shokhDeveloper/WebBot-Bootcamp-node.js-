const c = require("config");
const TelegramBot = require("node-telegram-bot-api");

const bot = new TelegramBot(c.get("BOT_TOKEN"), {polling: true});

module.exports = bot;

require("./message");
const { findOrCreateUser, setUserLocation } = require("../handlers/user.handler");
const bot = require("./bot")

bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    if (msg.chat.type !== "private") return;

    if (text == "/start") {
        const { user, isNew } = await findOrCreateUser(chatId);
        if (isNew) {
            return bot.sendMessage(chatId, `Welcome the bot. Please send your location`, {
                reply_markup: {
                    keyboard: [[{ text: "Send location", request_location: true }]],
                    resize_keyboard: true
                }
            }
            );
        } else {
            if (!user.lat || !user.long) {
                bot.sendMessage(chatId, `Please send your location`, {
                    reply_markup: {
                        keyboard: [[{ text: "Send location", request_location: true }]],
                        resize_keyboard: true
                    }
                })
            } else {
                bot.sendMessage(chatId, `You can open Web bot`, {
                    reply_markup: {
                        remove_keyboard: true,
                        inline_keyboard: [
                            [{
                                text: "Open Web Bot", web_app: {
                                    url: "https://trimestral-snowless-everleigh.ngrok-free.dev"
                                }
                            }]
                        ]
                    }
                })
            }
        }
    }
});

bot.on("location", async (msg) => {
    const chatId = msg.chat.id;

    const { latitude, longitude } = msg.location;

    await setUserLocation(chatId, latitude, longitude);

    bot.sendMessage(chatId, `Location saved. You can open Web Bot`, {
        reply_markup: {
            remove_keyboard: true,
            inline_keyboard: [
                [{
                    text: "Open Web Bot", web_app: {
                        url: "https://trimestral-snowless-everleigh.ngrok-free.dev"
                    }
                }]
            ]
        }
    })
})

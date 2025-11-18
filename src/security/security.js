const c = require("config");
const crypto = require("node:crypto");
const security = (req, res) => {
    const initData = req.headers.initData;

    const encoded = decodeURIComponent(initData);
    const secretKey = crypto.createHmac("sha256", "WebAppData").update(c.get("BOT_TOKEN"));

    const arr = encoded.split("&");
    const hashIndex = arr.findIndex((str) => str.startsWith("hash="));
    const hash = arr.splice(hashIndex)[0].split("=")[1];

    arr.sort((a,b) => a.localeCompare(b));

    const dataCheckString = arr.join("\n");

     const _hash = crypto
    .createHmac("sha256", secretKey.digest())
    .update(dataCheckString)
    .digest("hex");

    if(hash !== _hash){
        return res.status(400).json({
            message: "Invalish hesh"
        })
    };
    return res.json({
        message: "Success"
    });
};

module.exports = security;
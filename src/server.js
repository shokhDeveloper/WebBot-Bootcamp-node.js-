const c = require("config");
const path = require("node:path");
const express = require("express");
const security = require("./security/security");
const checkInitData = require("./middlewares/checkInitData");
const getProducts = require("./handlers/product.handler");
const { setProductToCart } = require("./handlers/cart.handler");

const app = express();
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(process.cwd(), "public")))

app.get("/", async (_, res) => {
    const products = await getProducts()
    res.render("index", {products})
});
app.post("/user", checkInitData, security);

app.post("/cart", checkInitData, async (req, res) => {
    let cart = req.body;
    const user_id = req.user.id;
    if(!Array.isArray(cart)){
        return res.status(400).json({
            message: "Cart should be an array"
        })
    }
    await setProductToCart(user_id, cart);

    return res.status(201).json({message: "Product successfully added to cart", status: 201})
});

async function bootstrap(){
    try{
        require("./bot/bot");
        const PORT = c.get("PORT") || 3000;
        app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
    }catch(err){
        console.log(err)
    }
}

bootstrap();
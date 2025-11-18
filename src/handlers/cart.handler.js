const supabase = require("../lib/supabase");
const { findOrCreateUser } = require("./user.handler");

const setProductToCart = async (chatId, cart) => {
    const { user } = await findOrCreateUser(chatId);
    cart = cart.map((product) => {
        return {
            product_id: product.product_id,
            user_id: user.user_id,
            count: product.count
        }
    });
    await supabase.from("cart").delete().eq("user_id", user.user_id);
    const {data} = await supabase.from("cart").upsert(cart).select("*");
    return data
};

module.exports = {setProductToCart}
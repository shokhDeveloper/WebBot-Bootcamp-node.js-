const supabase = require("../lib/supabase");

async function getProducts(){
    const {data, error} = await supabase.from("products").select("*");
    if(error) throw new Error(`Get products error: ${error.message}`);
    return data;
};

module.exports = getProducts;
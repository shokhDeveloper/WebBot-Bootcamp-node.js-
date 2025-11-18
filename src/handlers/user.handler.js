const supabase = require("../lib/supabase");

async function getUsers(){
    const {data, error} = await supabase.from("users").select("*");
    if(error) throw new Error(`Get users error: ${error.message}`);
    return data;
};

async function findOrCreateUser(chatId){
    const {data, error} = await supabase.from("users").select("*").eq("chatId", chatId);
    console.log(data, error)
    if(error) throw new Error(`Get user error: ${error.message}`);
    if(!data.length){
        const {data, error} = await supabase.from("users").insert({chatId}).select("*");
        if(error) throw new Error(`Create user error: ${error.message}`);
        return {user: data[0], isNew: true};
    }else return {user: data[0], isNew: false};
};

async function setUserLocation(chatId, latitude, longitude){
    const {data, error} = await supabase.from("users").update({lat: latitude, long: longitude}).eq("chatId", chatId).select("*");
    if(error) throw new Error(`Update user location error: ${error.message}`);
    return data
}

module.exports = {getUsers, findOrCreateUser, setUserLocation};


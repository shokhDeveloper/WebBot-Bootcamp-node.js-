const MainButton = window.Telegram.WebApp.MainButton;
MainButton.show();
async function getData(){
    const initData = await window.Telegram.WebApp.initData;
    let response = await fetch("/user", {
        method: "POST",
        headers: {
            "Content-type": "application/json",
            initData
        }
    });
    response = await response.json();
    console.log(response)
}
getData();

let cart = [];

function createProduct(product_id, parent){
    let product = {
        product_id,
        name: parent.parentNode.querySelector(".product_title").textContent,
        price: parseInt(parent.parentNode.querySelector(".product_price").textContent)
    };
    return product
}

window.addEventListener("click", (evt) => {
    const elTarget = evt.target;
    if(elTarget.matches(".product_button_inc")){
        let product_id = elTarget.dataset.id;
        let product = createProduct(product_id, elTarget.parentNode);
        const findIndex = cart.findIndex(cProduct => cProduct.product_id == product.product_id);
        if(findIndex !== -1){
            cart[findIndex].count += 1
        }else{
            product.count = 1;
            cart.push(product);
        }
        const elProductCount = evt.target.parentNode.querySelector(".product_quantity")
        let count = elProductCount.textContent;
        count++
        elProductCount.textContent = count;
        updateProduct()
        setCartProducts()
    };
    
    if(elTarget.matches(".product_button_dec")){
        let product_id = elTarget.dataset.id;
        let product = createProduct(product_id, elTarget.parentNode);
        const findIndex = cart.findIndex(cProduct => cProduct.product_id == product.product_id);
        if(findIndex != -1){
            if(cart[findIndex].count == 1){
                cart.splice(findIndex, 1)
            }
            if(cart[findIndex]?.count > 1){
                cart[findIndex].count -= 1;
            }
        }
        const elProductCount = evt.target.parentNode.querySelector(".product_quantity")
        let count = elProductCount.textContent;
        if (count > 0) {
            count--
            elProductCount.textContent = count;
        }
        updateProduct()
        setCartProducts()
    }
});

function updateProduct(){
    const total = cart.reduce((acc, item) => acc += (item.price * item.count), 0);   
    if(total == 0){
        MainButton.setText("Savatcha bo'sh");
    }else{
        MainButton.setText(`Umumiy ${total} so'm`)
    }
}

updateProduct();

async function setCartProducts(){
    const initData = await window.Telegram.WebApp.initData;
    const response = await fetch("/cart", {
        method: "POST",
        headers: {
            "Content-type": "application/json",
            initData
        },
        body: JSON.stringify(cart)
    });
    console.log(await response.json());
}

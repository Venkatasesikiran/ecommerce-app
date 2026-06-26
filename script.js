function addToCart(product){

    let li = document.createElement("li");
    li.textContent = product;

    document.getElementById("cartList").appendChild(li);
}
let count = 0;

function addToCart(product){

    let li = document.createElement("li");
    li.textContent = product;

    document.getElementById("cartList").appendChild(li);

    count++;
    alert("Items in cart: " + count);
}
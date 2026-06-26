let total = 0;

function addToCart(name, price)
{
    let li =
    document.createElement("li");

    li.innerHTML =
name + " - Rs. " + price +
' <button onclick="removeItem(this,' + price + ')">Remove</button>';

    document.getElementById("cartList")
    .appendChild(li);

    total = total + price;

    document.getElementById("total").innerHTML =
    "Total: Rs. " + total;
    localStorage.setItem(
"cart",
document.getElementById("cartList").innerHTML
);

localStorage.setItem(
"total",
total
);
}
function removeItem(button, price)
{
    button.parentElement.remove();

    total = total - price;

    document.getElementById("total").innerHTML =
    "Total: Rs. " + total;
    localStorage.setItem(
"cart",
document.getElementById("cartList").innerHTML
);

localStorage.setItem(
"total",
total
);
}
function clearCart()
{
    document.getElementById("cartList").innerHTML = "";

    total = 0;

    document.getElementById("total").innerHTML =
    "Total: Rs. 0";
    localStorage.removeItem("cart");
localStorage.removeItem("total");
}
window.onload = function()
{
    let savedCart =
    localStorage.getItem("cart");

    let savedTotal =
    localStorage.getItem("total");

    if(savedCart)
    {
        document.getElementById("cartList").innerHTML =
        savedCart;
    }

    if(savedTotal)
    {
        total = Number(savedTotal);

        document.getElementById("total").innerHTML =
        "Total: Rs. " + total;
    }
}
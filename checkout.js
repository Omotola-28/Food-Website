if(
    localStorage.getItem("loggedIn")
    !== "true"
){

    window.location.href =
    (localStorage.getItem("user") ? "login.html" : "register.html");

}

const cart =
JSON.parse(localStorage.getItem("cart")) || [];

const orderItems =
document.getElementById("order-items");

const totalPrice =
document.getElementById("total-price");

let total = 0;

// Display Cart Items
cart.forEach(item => {

    total += item.price * item.quantity;

    orderItems.innerHTML += `

        <div class="order-item">

            <span>
                ${item.name} × ${item.quantity}
            </span>

            <span>
                ₦${(item.price * item.quantity).toLocaleString()}
            </span>

        </div>

    `;
});

// Display Total Amount
totalPrice.textContent =
`₦${total.toLocaleString()}`;

// Checkout Form Submission
document
.getElementById("checkout-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    // Create Order Object
    const order = {

    customerName:
    document.getElementById("name").value,

    phone:
    document.getElementById("phone").value,

    address:
    document.getElementById("address").value,

    items: cart,

    totalAmount: total,

    status: "Pending",

    orderDate:
    new Date().toLocaleString()

};

    // Save Order History
    let orders =
    JSON.parse(localStorage.getItem("orders"))
    || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

   localStorage.setItem(
    "lastOrder",
    JSON.stringify(order)
);

    // Save Latest Order For Receipt
    localStorage.setItem(
        "latestOrder",
        JSON.stringify(order)
    );

    // Clear Cart
    localStorage.removeItem("cart");

    // Go To Receipt Page
    window.location.href =
    "receipt.html";

});
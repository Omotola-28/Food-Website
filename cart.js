if(
    localStorage.getItem("loggedIn")
    !== "true"
){

    window.location.href =
    (localStorage.getItem("user") ? "login.html" : "register.html");

}

const cartItemsContainer =
document.getElementById("cart-items");

const totalPriceElement =
document.getElementById("total-price");

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

// Update Cart Counter
function updateCartCount(){

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    const cartCount =
    document.getElementById("cart-count");

    if(cartCount){

        cartCount.textContent =
        totalItems;

    }
}

// Display Cart
function displayCart(){

    cartItemsContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartItemsContainer.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}"
            alt="${item.name}">

            <div class="cart-details">

                <h3>${item.name}</h3>

                <p>
                    ₦${item.price.toLocaleString()}
                </p>

                <div class="quantity-box">

                    <button
                    onclick="decreaseQuantity(${index})">
                    -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                    onclick="increaseQuantity(${index})">
                    +
                    </button>

                </div>

            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${index})">

            Remove

            </button>

        </div>

        `;

    });

    totalPriceElement.textContent =
    `₦${total.toLocaleString()}`;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

}

// Increase Quantity
function increaseQuantity(index){

    cart[index].quantity++;

    displayCart();

}

// Decrease Quantity
function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    displayCart();

}

// Remove Item
function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();

}

// Initial Load
displayCart();
updateCartCount();

// Checkout Button
document
.getElementById("checkout-btn")
.addEventListener("click", () => {

    window.location.href =
    "checkout.html";

});

// Logout
const logoutBtn =
document.getElementById("logout-btn");

if(logoutBtn){

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("loggedIn");

        window.location.href =
        "login.html";

    });

}
if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = localStorage.getItem("user") ? "login.html" : "register.html";
}

const ordersContainer =
document.getElementById("orders-container");

let orders =
JSON.parse(localStorage.getItem("orders"))
|| [];

function displayOrders(){

    ordersContainer.innerHTML = "";

    if(orders.length === 0){

        ordersContainer.innerHTML =
        "<h2>No Orders Available</h2>";

        return;

    }

    orders.forEach((order,index)=>{

        let itemsHTML = "";

        order.items.forEach(item=>{

            const quantity = item.quantity || 1;

            itemsHTML += `
                <li>
                    ${item.name} × ${quantity}
                    - ₦${(item.price * quantity).toLocaleString()}
                </li>
            `;

        });

        ordersContainer.innerHTML += `

        <div class="order-card">

            <h3>Order #${index + 1}</h3>

            <p><strong>Name:</strong> ${order.customerName}</p>

            <p><strong>Phone:</strong> ${order.phone}</p>

            <p><strong>Address:</strong> ${order.address}</p>

            <p><strong>Date:</strong> ${order.orderDate}</p>

            <p><strong>Status:</strong> ${order.status || "Pending"}</p>

            <p><strong>Total:</strong> ₦${order.totalAmount.toLocaleString()}</p>

            <div class="order-items">

                <strong>Ordered Items:</strong>

                <ul>

                    ${itemsHTML}

                </ul>

            </div>

            ${
                order.status === "Delivered"

                ?

                `<button disabled>Delivered ✓</button>`

                :

                `<button class="delete-btn"
                onclick="completeOrder(${index})">

                Mark As Delivered

                </button>`
            }

        </div>

        `;

    });

}

function completeOrder(index){

    orders[index].status = "Delivered";

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    alert("Order marked as Delivered!");

    displayOrders();
}

displayOrders();
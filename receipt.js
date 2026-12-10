const receiptContent =
document.getElementById("receipt-content");

const receipt =
JSON.parse(localStorage.getItem("latestOrder"));

if(receipt){

    let itemsHTML = "";

    receipt.items.forEach(item => {

        itemsHTML += `

        <div class="receipt-item">

            <span>
                ${item.name} x ${item.quantity}
            </span>

            <span>
                ₦${(item.price * item.quantity).toLocaleString()}
            </span>

        </div>

        `;
    });

    receiptContent.innerHTML = `

        <p><strong>Name:</strong>
        ${receipt.customerName}</p>

        <p><strong>Phone:</strong>
        ${receipt.phone}</p>

        <p><strong>Address:</strong>
        ${receipt.address}</p>

        <p><strong>Date:</strong>
        ${receipt.orderDate}</p>

        <hr><br>

        ${itemsHTML}

        <hr>

        <p class="total">

            Total:
            ₦${receipt.totalAmount.toLocaleString()}

        </p>
        <p style="margin-top:20px;text-align:center;">
Thank you for choosing BurgerByte 🍔🍕
</p>

    `;
}


const reviewSection =
document.getElementById("review-section");

const orders =
JSON.parse(localStorage.getItem("orders"))
|| [];

const latestOrder =
orders[orders.length - 1];

if(
    latestOrder &&
    latestOrder.status === "Delivered"
){

   reviewSection.innerHTML = `

    <h3>Rate Your Order</h3>

    <form id="review-form">

        <input
        type="text"
        id="review-name"
        placeholder="Your Name"
        required>

        <select id="review-rating">

            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>

        </select>

        <textarea
        id="review-text"
        placeholder="Write your review"
        required></textarea>

        <button type="submit">
            Submit Review
        </button>

    </form>

`;
document
.getElementById("review-form")
?.addEventListener("submit", function(e){

    e.preventDefault();

    const review = {

        name:
        document.getElementById(
            "review-name"
        ).value,

        rating:
        document.getElementById(
            "review-rating"
        ).value,

        text:
        document.getElementById(
            "review-text"
        ).value,

        date:
        new Date().toLocaleString()

    };

    let reviews =
    JSON.parse(
        localStorage.getItem("reviews")
    ) || [];

    reviews.push(review);

    localStorage.setItem(
        "reviews",
        JSON.stringify(reviews)
    );

    alert("Review Submitted!");

});

}
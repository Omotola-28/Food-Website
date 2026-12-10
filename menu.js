if(
    localStorage.getItem("loggedIn")
    !== "true"
){

    window.location.href =
    (localStorage.getItem("user") ? "login.html" : "register.html");

}
const foods = [

    {
        id:1,
        name:"Classic Burger",
        category:"Burger",
        price:6000,
        image:"images/classic-burger.jpg",
        description:"Juicy beef burger with lettuce and cheese."
    },

    {
        id:2,
        name:"Double Cheese Burger",
        category:"Burger",
        price:8000,
        image:"images/double-cheese.jpg",
        description:"Double beef patty loaded with cheese."
    },

    {
        id:3,
        name:"Chicken Burger",
        category:"Burger",
        price:9500,
        image:"images/chicken-burger.jpg",
        description:"Crispy chicken burger with special sauce."
    },

    {
        id:4,
        name:"Pepperoni Pizza",
        category:"Pizza",
        price:9000,
        image:"images/pepperoni-pizza.jpg",
        description:"Loaded with pepperoni and mozzarella."
    },

    {
        id:5,
        name:"BBQ Chicken Pizza",
        category:"Pizza",
        price:15000,
        image:"images/bbq-pizza.jpg",
        description:"BBQ chicken pizza with extra cheese."
    },

    {
        id:6,
        name:"Veggie Pizza",
        category:"Pizza",
        price:10000,
        image:"images/veggie-pizza.jpg",
        description:"Fresh vegetables on a cheesy crust."
    },
    {
        id:7,
        name:"Double Decker Beef Cheeseburger:",
        category:"Burger",
        price:14000,
        image:"images/decker.jpg",
        description:"Two thick beef patties layered with double chees."
    },
    {
        id:8,
        name:"Chief Burger",
        category:"Burger",
        price:12000,
        image:"images/burger.jpg",
        description:"Soulfully spiced fried chicken with cheese, lettuce, and secret sauce."
    },
    {
        id:9,
        name:"Beef Suya Pizza",
        category:"Pizza",
        price:7000,
        image:"images/beef.jpg",
        description:"Features diced beef suya infused with traditional yaji spice."
    },
   
    {
        id:10,
        name:"Chicken Suya Pizza",
        category:"Pizza",
        price:13000,
        image:"images/chicken.jpg",
        description:"Topped with spicy, smoky suya-marinated chicken chunks, onions, and bell pepper."
    }

];

const menuContainer =
document.getElementById("menu-container");

function displayFoods(foodList){

    menuContainer.innerHTML = "";

    foodList.forEach(food => {

        menuContainer.innerHTML += `

        <div class="food-card">

            <img src="${food.image}"
            alt="${food.name}">

            <div class="food-details">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <p class="price">
                    ₦${food.price.toLocaleString()}
                </p>

                <button onclick="addToCart(${food.id})">
    Add To Cart
</button>

            </div>

        </div>

        `;
    });
}

displayFoods(foods);


const searchInput =
document.getElementById("search-input");

searchInput.addEventListener("input", filterFoods);


const categoryFilter =
document.getElementById("category-filter");

categoryFilter.addEventListener(
    "change",
    filterFoods
);


function filterFoods(){

    const searchValue =
    searchInput.value.toLowerCase();

    const selectedCategory =
    categoryFilter.value;

    const filteredFoods =
    foods.filter(food => {

        const matchesSearch =
        food.name
        .toLowerCase()
        .includes(searchValue);

        const matchesCategory =

        selectedCategory === "all"

        ||

        food.category === selectedCategory;

        return (
            matchesSearch &&
            matchesCategory
        );

    });

    displayFoods(filteredFoods);
}


function addToCart(id){

    const selectedFood =
    foods.find(food => food.id === id);

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    const existingItem =
    cart.find(item => item.id === id);

    if(existingItem){

        existingItem.quantity += 1;

    }else{

        cart.push({
            ...selectedFood,
            quantity: 1
        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    updateCartCount();

    alert(`${selectedFood.name} added to cart`);
}
const logoutBtn =
document.getElementById("logout-btn");

if(logoutBtn){

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("loggedIn");

        window.location.href = localStorage.getItem("user") ? "login.html" : "register.html";

    });

}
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
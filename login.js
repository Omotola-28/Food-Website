document
.getElementById("login-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    const email =
    document.getElementById("email").value.trim().toLowerCase();

    const password =
    document.getElementById("password").value;

    const user =
    JSON.parse(localStorage.getItem("user"));

    if(
        user &&
        user.email.trim().toLowerCase() === email &&
        user.password === password
    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

         const popup =
    document.getElementById("welcome-popup");

    const text =
    document.getElementById("welcome-text");

    text.textContent =
`Welcome back, ${user.name}! Ready for some delicious burgers and pizzas? 🍔🍕`;
    popup.style.display = "block";

    setTimeout(() => {

        window.location.href =
        email === "omotolaadebola30@gmail.com" ? "admin.html" : "index.html";

    }, 2000);

}else{

    alert("Invalid Login Details");

}

});

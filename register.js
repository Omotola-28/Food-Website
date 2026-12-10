document
.getElementById("register-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (password.length < 6) {
        alert("Please use a password with at least 6 characters.");
        return;
    }

    const user = {

        name:
        name,

        email:
        email,

        password:
        password

    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert("Registration Successful!");

    window.location.href =
    "login.html";

});
document
    .getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        if (email === "" || password === "") {

            alert("Please enter email and password.");

            return;
        }

        // Demo login
        alert("Login successful!");

        // Open ShopEase home page
        window.location.href = "home.html";
    });


function showSignup() {

    alert("Sign Up page will be added next.");
}
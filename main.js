// 
const username = document.getElementById("username").value;
const password = document.getElementById("password").value;
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function() {
    if (username === "cheeseburger123" && password === "cheeseburgerlover123") {
        alert("Login successful!");
    } else {
        alert("Login failed!");
    }
}); 
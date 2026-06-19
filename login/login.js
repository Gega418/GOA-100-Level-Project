const form = document.querySelector("form")

form.addEventListener("submit", (e) => {
    e.preventDefault()

    const email = e.target.email.value
    const password = e.target.password.value

    const users = JSON.parse(localStorage.getItem("users")) || []

    const loggedInUser = users.find(
        user => user.email === email && user.pass === password
    )

    if (loggedInUser) { 
        alert("successfully logged in")
        localStorage.setItem("currentUser", JSON.stringify(loggedInUser))
        location.href = "../index.html"
    } else {
        alert("password or email is incorrect")
    }
})

const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");  
  navMenu.classList.toggle("active");
});
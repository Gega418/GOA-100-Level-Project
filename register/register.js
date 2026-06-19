const users = JSON.parse(localStorage.getItem("users")) || []
const form = document.querySelector("form")

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const fName = e.target.firstName.value
    const lName = e.target.lastName.value  
    const email = e.target.email.value
    const pass = e.target.password.value

    const newUser = {
        fName,
        email,
        pass
    }
    const userExists = users.some((user) => user.email === newUser.email)
    if(userExists) {
        alert("email already exists")
        return
    }

    if(pass.length < 8){
        alert("password must be minimum 8 characters")
        return
    }

    if(!email.includes("@")){
        alert("email is incorrect it should have @")
        return
    }
    users.push(newUser)

    localStorage.setItem("users", JSON.stringify(users))
    alert("you have successfully registered")
    location.href = "../login/login.html";
})

const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");  
  navMenu.classList.toggle("active");
});
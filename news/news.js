const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const authContainer = document.getElementById("nav-buttons");

if (currentUser && authContainer) {
    authContainer.innerHTML = `
        <a href="../profile/profile.html" id="profile-link">
            ${currentUser.fName}
        </a>
        <button id="log-out">
            Log Out
        </button>
    `;

    document.getElementById("log-out").addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        location.reload();
    });
}

const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");  
  navMenu.classList.toggle("active");
});
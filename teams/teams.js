const container = document.getElementById("teams-container");
const searchInput = document.querySelector("input")

let teams_favorites = JSON.parse(localStorage.getItem("teams_favorites")) || []
let allTeams = []

fetch("../data/teams.json").then((res) => res.json()).then((data) => {
  allTeams = data
  renderTeams(allTeams)
});

function renderTeams(teams) {
  container.innerHTML = ""

  teams.forEach((team) => {
    const card = document.createElement("div")
    card.classList.add("team-card");

    const isFav = teams_favorites.includes(team.name)

    card.innerHTML = `
      <div class="team-top">
        <img src="${team.image}">
        <button class="star-btn ${isFav ? "active" : ""}">★</button>
      </div>

      <h3>${team.name}</h3>
      <p><b>Country:</b> ${team.country}</p>
      <p><b>City:</b> ${team.city}</p>
      <p><b>Stadium:</b> ${team.stadium}</p>
      <p><b>League:</b> ${team.league}</p>
    `;

    const starBtn = card.querySelector(".star-btn")

    starBtn.addEventListener("click", (e) => {
      e.preventDefault()

      if (!currentUser) {
        alert("ფავორიტებში დასამატებლად გთხოვთ გაიაროთ ავტორიზაცია!")
        location.href = "../login/login.html" 
        return
      }

      if (teams_favorites.includes(team.name)) {
        teams_favorites = teams_favorites.filter((nowTeam) => nowTeam !== team.name)
        starBtn.classList.remove("active")
      } else {
        teams_favorites.push(team.name)
        starBtn.classList.add("active")
      }
      
      localStorage.setItem("teams_favorites", JSON.stringify(teams_favorites))
    })

    container.appendChild(card)
  })
}

searchInput.addEventListener("input", (e) => {
  e.preventDefault()
  const searchTerm = searchInput.value.toLowerCase();

  const filteredTeams = allTeams.filter((team) => 
    team.name.toLowerCase().includes(searchTerm)
  )

  renderTeams(filteredTeams)
});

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
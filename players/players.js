const container = document.getElementById("players-container");
const searchInput = document.querySelector("input")

let players_favorites = JSON.parse(localStorage.getItem("players_favorites")) || []
let allPlayers = []

fetch("../data/footballers.json").then((res) => res.json()).then((data) => {
  allPlayers = data
  renderPlayers(allPlayers)
});

function renderPlayers(players) {
  container.innerHTML = ""

  players.forEach((player) => {
    const card = document.createElement("div")
    card.classList.add("player-card");

    const isFav = players_favorites.includes(player.name)

    card.innerHTML = `
      <div class="player-top">
        <img src="${player.photo_url}" class="img">
        <button class="star-btn ${isFav ? "active" : ""}">★</button>
      </div>

      <h3>${player.name}</h3>
      <p><b>Nationality:</b> ${player.nationality}</p>
      <p><b>Birth Year:</b> ${player.birth_year}</p>
      <p><b>Position:</b> ${player.position}</p>
      <p><b>Current Club:</b> ${player.current_club}</p>
    `;

    const starBtn = card.querySelector(".star-btn")

    starBtn.addEventListener("click", (e) => {
      e.preventDefault()
      if (!currentUser) {
        alert("ფავორიტებში დასამატებლად გთხოვთ გაიაროთ ავტორიზაცია!")
        location.href = "../login/login.html" 
        return
      }

      if (players_favorites.includes(player.name)) {
        players_favorites = players_favorites.filter((nowPlayer) => nowPlayer !== player.name)
        starBtn.classList.remove("active")
      } else {
        players_favorites.push(player.name)
        starBtn.classList.add("active")
      }
      
      localStorage.setItem("players_favorites", JSON.stringify(players_favorites))
    })

    container.appendChild(card)
  })
}

searchInput.addEventListener("input", (e) => {
  e.preventDefault()
  const searchTerm = searchInput.value.toLowerCase();

  const filteredPlayers = allPlayers.filter((player) => 
    player.name.toLowerCase().includes(searchTerm)
  )

  renderPlayers(filteredPlayers)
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
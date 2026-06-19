const container = document.getElementById("leagues-container");
const searchInput = document.querySelector("input")

let leagues_favorites = JSON.parse(localStorage.getItem("leagues_favorites")) || []
let allLeagues = []

fetch("../data/leagues.json").then((res) => res.json()).then((data) => {
  allLeagues = data
  renderLeagues(allLeagues)
});

function renderLeagues(leagues) {
  container.innerHTML = ""

  leagues.forEach((league) => {
    const card = document.createElement("div")
    card.classList.add("league-card");

    const isFav = leagues_favorites.includes(league.name)

    card.innerHTML = `
      <div class="league-top">
        <img src="${league.logo_url}">
        <button class="star-btn ${isFav ? "active" : ""}">★</button>
      </div>

      <h3>${league.name}</h3>
      <p><b>Country:</b> ${league.country}</p>
      <p><b>Confederation:</b> ${league.confederation}</p>
      <p><b>Teams:</b> ${league.teams_count}</p>
      <p><b>Current Champion:</b> ${league.current_champion}</p>
    `;

    const starBtn = card.querySelector(".star-btn")

    starBtn.addEventListener("click", (e) => {
      e.preventDefault()

      if (!currentUser) {
        alert("ფავორიტებში დასამატებლად გთხოვთ გაიაროთ ავტორიზაცია!")
        location.href = "../login/login.html" 
        return
      }

      if (leagues_favorites.includes(league.name)) {
        leagues_favorites = leagues_favorites.filter((nowLeague) => nowLeague !== league.name)
        starBtn.classList.remove("active")
      } else {
        leagues_favorites.push(league.name)
        starBtn.classList.add("active")
      }
      
      localStorage.setItem("leagues_favorites", JSON.stringify(leagues_favorites))
    })

    container.appendChild(card)
  })
}

searchInput.addEventListener("input", (e) => {
  e.preventDefault()
  const searchTerm = searchInput.value.toLowerCase();

  const filteredLeagues = allLeagues.filter((league) => 
    league.name.toLowerCase().includes(searchTerm)
  )

  renderLeagues(filteredLeagues)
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
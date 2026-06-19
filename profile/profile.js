const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const authContainer = document.getElementById("nav-buttons");

if (!currentUser) {
    location.href = "../index.html";
}

if (currentUser && authContainer) {
    authContainer.innerHTML = `
        <a href="./profile/profile.html" id="profile-link">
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

document.getElementById("welcome-user").innerText = `Welcome, ${currentUser.fName}!`;

const teamsFav = JSON.parse(localStorage.getItem("teams_favorites")) || [];
const playersFav = JSON.parse(localStorage.getItem("players_favorites")) || [];
const leaguesFav = JSON.parse(localStorage.getItem("leagues_favorites")) || [];

const teamsContainer = document.getElementById("fav-teams-container");
const playersContainer = document.getElementById("fav-players-container");
const leaguesContainer = document.getElementById("fav-leagues-container");

fetch("../data/teams.json")
    .then(res => res.json())
    .then(data => {
        const filtered = data.filter(team => teamsFav.includes(team.name));
        if(filtered.length === 0) {
            teamsContainer.innerHTML = `<p class="empty-msg">No favorite teams added yet.</p>`;
            return;
        }
        filtered.forEach(team => {
            const card = document.createElement("div");
            card.classList.add("team-card");
            card.innerHTML = `
                <div class="team-top"><img src="${team.image}"></div>
                <h3>${team.name}</h3>
                <p><b>Country:</b> ${team.country}</p>
                <p><b>League:</b> ${team.league}</p>
            `;
            teamsContainer.appendChild(card);
        });
    });

fetch("../data/footballers.json")
    .then(res => res.json())
    .then(data => {
        const filtered = data.filter(player => playersFav.includes(player.name));
        if(filtered.length === 0) {
            playersContainer.innerHTML = `<p class="empty-msg">No favorite players added yet.</p>`;
            return;
        }
        filtered.forEach(player => {
            const card = document.createElement("div");
            card.classList.add("player-card");
            card.innerHTML = `
                <div class="player-top"><img src="${player.photo_url}" class="img"></div>
                <h3>${player.name}</h3>
                <p><b>Nationality:</b> ${player.nationality}</p>
                <p><b>Position:</b> ${player.position}</p>
                <p><b>Current Club:</b> ${player.current_club}</p>
            `;
            playersContainer.appendChild(card);
        });
    });

fetch("../data/leagues.json")
    .then(res => res.json())
    .then(data => {
        const filtered = data.filter(league => leaguesFav.includes(league.name));
        if(filtered.length === 0) {
            leaguesContainer.innerHTML = `<p class="empty-msg">No favorite leagues added yet.</p>`;
            return;
        }
        filtered.forEach(league => {
            const card = document.createElement("div");
            card.classList.add("league-card");
            card.innerHTML = `
                <div class="league-top"><img src="${league.logo_url}"></div>
                <h3>${league.name}</h3>
                <p><b>Country:</b> ${league.country}</p>
                <p><b>Teams:</b> ${league.teams_count}</p>
                <p><b>Champion:</b> ${league.current_champion}</p>
            `;
            leaguesContainer.appendChild(card);
        });
    });

const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");  
  navMenu.classList.toggle("active");
});
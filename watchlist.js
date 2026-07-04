const burger = document.getElementById("burger-toggle");
const navMenu = document.getElementById("nav-menu");
burger.addEventListener("click", () => { navMenu.classList.toggle("active"); });

const listOutput = document.getElementById("watchlist-output-list");

function displayWatchlist() {
    let savedMovies = JSON.parse(localStorage.getItem("savedMovies")) || [];
    listOutput.innerHTML = "";

    if (savedMovies.length === 0) {
        listOutput.innerHTML = "<p style='color:#a0a5b5;'>No titles currently saved in your watchlist tracker.</p>";
        return;
    }

    savedMovies.forEach((movie, index) => {
        const row = document.createElement("div");
        row.className = "watchlist-row";
        row.innerHTML = `
            <span>🎬 ${movie}</span>
            <button class="delete-btn" onclick="removeMovie(${index})">Remove</button>
        `;
        listOutput.appendChild(row);
    });
}

window.removeMovie = function(index) {
    let savedMovies = JSON.parse(localStorage.getItem("savedMovies")) || [];
    savedMovies.splice(index, 1);
    localStorage.setItem("savedMovies", JSON.stringify(savedMovies));
    displayWatchlist();
}

displayWatchlist();
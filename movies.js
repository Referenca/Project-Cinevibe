// Burger Responsive Nav Toggle logic
const burger = document.getElementById("burger-toggle");
const navMenu = document.getElementById("nav-menu");
burger.addEventListener("click", () => { navMenu.classList.toggle("active"); });

// Fetch Data from JSONPlaceholder Server with Async/Await
async function getMoviesFromServer() {
    const container = document.getElementById("movie-container");
    
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=8");
        const items = await response.json();
        
        items.forEach((item) => {
            const card = document.createElement("div");
            card.className = "movie-card";
            card.innerHTML = `
                <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400" alt="Cover">
                <h3>Movie Choice #${item.id}</h3>
                <button class="btn" onclick="addToWatchlist('Movie Choice #${item.id}')">Add Watchlist</button>
            `;
            container.appendChild(card);
        });
    } catch (err) {
        container.innerHTML = "<p>Error loading content from API server.</p>";
    }
}

// Function to save elements to localstorage
window.addToWatchlist = function(title) {
    let currentList = JSON.parse(localStorage.getItem("savedMovies")) || [];
    if(!currentList.includes(title)){
        currentList.push(title);
        localStorage.setItem("savedMovies", JSON.stringify(currentList));
        alert(`${title} added to your watchlist workspace!`);
    } else {
        alert("Already inside your watchlist list.");
    }
}

// Fire request trigger automatically
getMoviesFromServer();
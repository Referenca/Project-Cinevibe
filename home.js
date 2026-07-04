// 1. Mobile Responsive Burger Menu
const burger = document.getElementById("burger-toggle");
const navMenu = document.getElementById("nav-menu");

burger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// 2. Header changes color on window scroll
const header = document.getElementById("main-header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// 3. LocalStorage Cookie Banner Controller
const cookiePanel = document.getElementById("cookie-panel");
const acceptBtn = document.getElementById("cookie-accept-btn");

// Check if user already accepted it previously
if (localStorage.getItem("cookieAccepted") === "true") {
    cookiePanel.classList.add("hidden");
}

// Click listener to hide it permanently
acceptBtn.addEventListener("click", () => {
    localStorage.setItem("cookieAccepted", "true");
    cookiePanel.classList.add("hidden");
});
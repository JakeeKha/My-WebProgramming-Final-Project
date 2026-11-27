const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".siteNav");

function closeMenu() {
    if (menuToggle && siteNav) {
        siteNav.classList.remove("is-open");
        menuToggle.textContent = "Menu";
    }
}

function toggleMenu() {
    if (siteNav.classList.contains("is-open")) {
        closeMenu();
    } else {
        siteNav.classList.add("is-open");
        menuToggle.textContent = "Close menu";
    }
}

function closeMenuAfterLinkClick(event) {
    if (event.target.tagName === "A") {
        closeMenu();
    }
}

function closeMenuOnEscape(event) {
    if (event.key === "Escape") {
        closeMenu();
    }
}

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", toggleMenu);
    siteNav.addEventListener("click", closeMenuAfterLinkClick);
    document.addEventListener("keydown", closeMenuOnEscape);
}
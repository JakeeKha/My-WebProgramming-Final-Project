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

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", toggleMenu);

    const navLinks = siteNav.querySelectorAll("a");
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", closeMenu);
    }
}
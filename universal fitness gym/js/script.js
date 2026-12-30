const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Close Menu

function closeMenu() {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");

}

// Open and Close Mobile Menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});

// Close After Clicking Navigation Link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

// Escape Key

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navLinks.classList.contains("open")
    ) {
        closeMenu();
        menuToggle.focus();
    }

});

// Desktop Resize

window.matchMedia("(min-width: 961px)")
    .addEventListener("change", closeMenu);

// Automatic Copyright Year

document.querySelector("#year").textContent =
    new Date().getFullYear();
// Select the navigation button and the navigation list.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open or close the mobile navigation when the menu button is clicked.
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    // Update accessibility information for screen readers.
    const isExpanded = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isExpanded);
});

// Close the mobile menu after a navigation link is selected.
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Show the current year automatically in the footer.
const yearElement = document.getElementById("year");
yearElement.textContent = new Date().getFullYear();

// Show the back-to-top button after the visitor scrolls down.
const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

// Scroll smoothly to the top when the button is clicked.
backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

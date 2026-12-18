
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");

// Mobile menu
menu.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".about-content, .skill-card, .project-card"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

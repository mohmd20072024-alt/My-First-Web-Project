// ===== LANGUAGE SWITCHING =====

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";

languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-ar]").forEach(element => {
        element.textContent = element.dataset[currentLanguage];
    });

    languageToggle.textContent = currentLanguage === "en" ? "AR" : "EN";
});


// ===== MOBILE MENU =====

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});


// ===== CLOSE MENU AFTER CLICK =====

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ===== SCROLL REVEAL =====

const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .interest-card, .approach-item, .contact-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ===== CURRENT YEAR =====

const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.innerHTML = footerText.innerHTML.replace(
        "2026",
        new Date().getFullYear()
    );
}
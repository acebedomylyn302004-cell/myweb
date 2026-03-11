// ================= ACTIVE NAV LINK =================
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ================= SMOOTH SCROLL =================
navLinks.forEach(link => {
    link.addEventListener("click", e => {
        if (link.getAttribute("href").startsWith("#")) {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: "smooth"
            });
        }
    });
});

// ================= MODAL FUNCTION WITH FADE-IN =================
const modals = document.querySelectorAll(".modal");
const btns = document.querySelectorAll(".view-more-btn");
const closes = document.querySelectorAll(".close");

// Open modal when button clicked
btns.forEach(btn => {
    btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.modal);
        if (modal) {
            modal.classList.add("show"); // use CSS animation
        }
    });
});

// Close modal when X clicked
closes.forEach(span => {
    span.addEventListener("click", () => {
        const modal = span.closest(".modal");
        modal.classList.remove("show"); // remove animation
    });
});

// Close modal by clicking outside modal content
window.addEventListener("click", e => {
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.classList.remove("show");
        }
    });
});

// ================= FADE-IN EFFECT ON SCROLL =================
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
    threshold: 0.3,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
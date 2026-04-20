/* ========================================
   AREZZO TRIP 2026 — JavaScript
   ======================================== */

// --- Smooth scroll voor menu links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
        // Sluit mobiel menu na klik
        document.querySelector('.nav-links').classList.remove('open');
    });
});

// --- Navbar shadow bij scrollen ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// --- Hamburger menu toggle ---
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// --- FAQ accordion ---
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        // Sluit alle andere items
        document.querySelectorAll('.faq-item').forEach(other => {
            if (other !== item) other.classList.remove('open');
        });
        item.classList.toggle('open');
    });
});

// --- Scroll animations (fade-in) ---
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Voeg fade-in toe aan secties en kaarten
document.querySelectorAll('.section h2, .section-intro, .agenda-item, .highlight-card, .checklist li, .faq-item, .house-content').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// --- Active nav link highlight bij scrollen ---
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
        }
    });
});
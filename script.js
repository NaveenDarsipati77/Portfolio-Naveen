// Mobile Menu Toggle
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-times');
    navbar.classList.toggle('active');
};

// Scroll Section Active Link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky Navbar
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when click navbar link (scroll)
    menuIcon.classList.remove('fa-times');
    navbar.classList.remove('active');
};

// Scroll Reveal Animation (using Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-animate');
        } else {
            // entry.target.classList.remove('show-animate'); // Optional: Repeat animation
        }
    });
}, {
    threshold: 0.1
});

const elementsToAnimate = document.querySelectorAll('.section-title, .about-content, .skills-container, .education-row, .project-card, .contact-container');
elementsToAnimate.forEach((el) => {
    observer.observe(el);
    el.style.opacity = '0';
    el.style.transform = 'translateY(100px)';
    el.style.transition = '1s ease'; // inline transition for JS control
});

// Helper for animation class
const handleReveal = () => {
    const reveals = document.querySelectorAll('.section-title, .about-container, .skills-container, .timeline-content, .cert-list li, .project-card, .contact-container');

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].style.opacity = '1';
            reveals[i].style.transform = 'translateY(0)';
        } else {
            // reveals[i].style.opacity = '0';
            // reveals[i].style.transform = 'translateY(50px)';
        }
    }
}

window.addEventListener('scroll', handleReveal);
window.addEventListener('load', handleReveal); // Trigger on load

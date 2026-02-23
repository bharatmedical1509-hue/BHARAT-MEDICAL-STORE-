// JavaScript functionality for mobile menu toggle, WhatsApp integration, smooth scrolling, and dynamic interactions for the medical store website.

// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('active');
}

// WhatsApp Integration
function openWhatsApp() {
    const phoneNumber = '+123456789'; // Replace with your number
    const message = encodeURIComponent('Hello, I need help with...');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Dynamic Interactions
const elements = document.querySelectorAll('.dynamic-element');
elements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.classList.add('hover');
    });
    element.addEventListener('mouseleave', () => {
        element.classList.remove('hover');
    });
});
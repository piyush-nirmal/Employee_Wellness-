// File Path: employee_wellness_project/static/js/animations.js

document.addEventListener("DOMContentLoaded", () => {
    // Select all elements that should be revealed on scroll
    const revealElements = document.querySelectorAll('.reveal');

    // Set up the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the element is in the viewport, add the 'active' class
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    // Tell the observer to watch each of our reveal elements
    revealElements.forEach(el => {
        observer.observe(el);
    });
});
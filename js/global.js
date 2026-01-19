document.addEventListener('DOMContentLoaded', () => {
    // Select the navbar elements
    const nav = document.querySelector('nav');
    const navLinks = document.querySelector('.nav-links');

    if (!nav || !navLinks) return;

    // Create Hamburger Button
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '&#9776;'; // Unicode hamburger icon
    hamburger.setAttribute('aria-label', 'Menu');

    // Insert hamburger into nav (before the list)
    nav.insertBefore(hamburger, navLinks);

    // Toggle Menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');

        // Change icon when active
        if (hamburger.classList.contains('toggle')) {
            hamburger.innerHTML = '&times;'; // Close icon
        } else {
            hamburger.innerHTML = '&#9776;'; // Hamburger icon
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
            hamburger.innerHTML = '&#9776;';
        }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
            hamburger.innerHTML = '&#9776;';
        });
    });
});

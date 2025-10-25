// Mobile Navbar Toggle
const navLinks = document.querySelector('.nav-links');
const toggleMenu = document.createElement('div');
toggleMenu.classList.add('menu-toggle');
toggleMenu.innerHTML = '&#9776;'; // hamburger icon
document.querySelector('header').appendChild(toggleMenu);

toggleMenu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth Scroll for Anchor Links
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    // Close mobile menu after click
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
    }
  });
});

// Mobile menu toggle
const menuBtn = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Contact form demo handler
const form = document.getElementById('demoContactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✨ Thanks for reaching out, Suraj will connect with you soon! (Demo contact)');
    form.reset();
  });
}
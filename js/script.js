// Navigation Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close nav on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.style.display = 'block';
  });
}

// Background music controls
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

if (backgroundMusic && musicToggle) {
  backgroundMusic.volume = 0.25;

  musicToggle.addEventListener('click', async () => {
    if (backgroundMusic.paused) {
      try {
        await backgroundMusic.play();
      } catch {
        musicToggle.querySelector('span').textContent = 'Riprova musica';
      }
    } else {
      backgroundMusic.pause();
    }
  });

  backgroundMusic.addEventListener('play', () => {
    musicToggle.setAttribute('aria-pressed', 'true');
    musicToggle.setAttribute('aria-label', 'Metti in pausa la musica di sottofondo');
    musicToggle.querySelector('span').textContent = 'Pausa musica';
  });

  backgroundMusic.addEventListener('pause', () => {
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.setAttribute('aria-label', 'Attiva musica di sottofondo');
    musicToggle.querySelector('span').textContent = 'Attiva musica';
  });
}


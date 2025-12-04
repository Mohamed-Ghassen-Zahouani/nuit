// ================================
// Animation au scroll (Intersection Observer)
// ================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  // Observer tous les éléments avec la classe 'reveal'
  document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
  });
}

// ================================
// Menu mobile toggle
// ================================
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      
      // Animation de l'icône hamburger
      const icon = navToggle.textContent;
      navToggle.textContent = icon === '☰' ? '✕' : '☰';
    });
    
    // Fermer le menu au clic sur un lien
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.textContent = '☰';
      });
    });
  }
}

// ================================
// Smooth scroll pour les ancres
// ================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Ne pas empêcher le comportement par défaut pour les liens externes
      if (href.startsWith('#') && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offsetTop = target.offsetTop - 80; // Offset pour la navbar
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// ================================
// Effet parallax sur le hero
// ================================
function initParallax() {
  const hero = document.querySelector('.hero');
  
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.5;
      hero.style.transform = `translate3d(0, ${rate}px, 0)`;
    });
  }
}

// ================================
// Animation de compteur
// ================================
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = Math.ceil(target);
      clearInterval(timer);
    } else {
      element.textContent = Math.ceil(start);
    }
  }, 16);
}

// ================================
// Effet de particules (optionnel)
// ================================
function createParticles() {
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles-container';
  particlesContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
  `;
  
  document.body.appendChild(particlesContainer);
  
  const particleCount = 20;
  const emojis = ['🛡️', '⚔️', '🏛️', '💪', '🌟'];
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.cssText = `
      position: absolute;
      font-size: ${Math.random() * 30 + 20}px;
      opacity: ${Math.random() * 0.3 + 0.1};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    particlesContainer.appendChild(particle);
  }
}

// ================================
// Effet de survol sur les cartes
// ================================
function initCardHoverEffects() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ================================
// Changement de couleur de la navbar au scroll
// ================================
function initNavbarScroll() {
  const navbar = document.querySelector('.nav-bar');
  
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.style.background = 'rgba(139, 69, 19, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      } else {
        navbar.style.background = 'var(--color-primary)';
        navbar.style.backdropFilter = 'none';
      }
    });
  }
}

// ================================
// Initialisation au chargement de la page
// ================================
document.addEventListener('DOMContentLoaded', () => {
  // Animations de base
  initScrollAnimations();
  initMobileMenu();
  initSmoothScroll();
  initNavbarScroll();
  
  // Effets visuels
  // initParallax(); // Désactivé par défaut, peut causer des problèmes de performance
  // createParticles(); // Désactivé par défaut
  
  // Effets interactifs
  setTimeout(() => {
    initCardHoverEffects();
  }, 500);
  
  // Animation d'entrée de page
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// ================================
// Préchargement des images (si nécessaire)
// ================================
function preloadImages(imageUrls) {
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
}

// ================================
// Détection de la préférence de mouvement réduit
// ================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Désactiver certaines animations si l'utilisateur préfère moins de mouvement
  document.querySelectorAll('.card, .mascot').forEach(el => {
    el.style.animation = 'none';
  });
}

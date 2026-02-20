import './styles/shared.css';
import './components/tailwind-config.js';
import { createNav, initMobileMenu } from './components/nav.js';
import { createFooter } from './components/footer.js';

// Initialize shared components
function initApp() {
  const app = document.getElementById('app');
  if (!app) return;

  // Get the page content (everything inside #page-content)
  const pageContent = document.getElementById('page-content');

  // Insert nav at the top of app
  const { header, overlay, mobileMenu } = createNav();
  app.insertBefore(header, app.firstChild);
  document.body.appendChild(overlay);
  document.body.appendChild(mobileMenu);

  // Append footer at end
  app.appendChild(createFooter());

  // Init mobile menu
  initMobileMenu();

  // Init scroll animations
  initScrollAnimations();

  // Add page-content animation class
  if (pageContent) {
    pageContent.classList.add('page-content');
  }
}

// Intersection Observer for scroll-triggered animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-fade-in-up').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

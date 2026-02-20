import { createMobileMenu, initMobileMenu } from './components/nav.js';
import { createFooter } from './components/footer.js';

// Initialize shared components
function initApp() {
  const app = document.getElementById('app');
  if (!app) return;

  // Create mobile menu (hidden by default, no visual flash)
  createMobileMenu();

  // Append footer at end
  app.appendChild(createFooter());

  // Init mobile menu event listeners
  initMobileMenu();

  // Init scroll animations (only for elements below the fold)
  initScrollAnimations();
}

// Intersection Observer for scroll-triggered animations
// Only animates elements that are NOT already visible in the initial viewport
function initScrollAnimations() {
  const viewportHeight = window.innerHeight;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-fade-in-up').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportHeight) {
      // Element is already in viewport - show immediately, no animation
      el.classList.add('visible');
      el.style.opacity = '1';
      el.style.animation = 'none';
    } else {
      // Element is below the fold - enable scroll animation
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    }
  });
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

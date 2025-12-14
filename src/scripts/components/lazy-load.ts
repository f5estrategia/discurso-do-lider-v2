/**
 * Lazy Loading - Intersection Observer for images and sections
 * Improves performance by loading content only when needed
 */

export function initLazyLoad(): void {
  // Lazy load images
  const images = document.querySelectorAll('img[loading="lazy"]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;

        // Load image
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }

        imageObserver.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px' // Start loading 50px before visible
  });

  images.forEach(img => imageObserver.observe(img));

  // Lazy load sections with animations
  const sections = document.querySelectorAll('[data-lazy]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('loaded');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px',
    threshold: 0.1
  });

  sections.forEach(section => {
    section.classList.add('loading');
    sectionObserver.observe(section);
  });
}

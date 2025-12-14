/**
 * Main entry point - Discurso do Líder Landing Page
 * Vanilla TypeScript - Ultra-lightweight bundle
 */

import { initCarousels } from './components/carousel';
import { initAccordions } from './components/accordion';
import { initLazyLoad } from './components/lazy-load';
import { initVSLPlayer } from './components/vsl-player';
import { initAnimations } from './utils/animations';

// Initialize all components when DOM is ready
function init(): void {
  console.log('🚀 Discurso do Líder LP v2.0 - Optimized');

  // Initialize VSL player
  initVSLPlayer();

  // Initialize carousels
  initCarousels();

  // Initialize accordions
  initAccordions();

  // Initialize lazy loading
  initLazyLoad();

  // Initialize animations
  initAnimations();

  console.log('✅ All components initialized');
}

// Wait for DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

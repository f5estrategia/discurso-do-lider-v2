/**
 * Animation utilities - CSS-based animations
 * Replaces Framer Motion with lightweight CSS
 */

export function initAnimations(): void {
  // Text reveal animation
  const reveals = document.querySelectorAll('.text-reveal');

  reveals.forEach((element, index) => {
    const delay = (element as HTMLElement).style.getPropertyValue('--reveal-delay') || `${index * 0.1}s`;
    (element as HTMLElement).style.animationDelay = delay;
  });

  // Mouse glow effect on buttons
  const glowButtons = document.querySelectorAll('.mouse-glow');

  glowButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = (button as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      (button as HTMLElement).style.setProperty('--mouse-x', `${x}px`);
      (button as HTMLElement).style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

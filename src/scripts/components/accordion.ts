/**
 * Vanilla Accordion - FAQ component
 * Lightweight, accessible, smooth animations
 */

export class Accordion {
  private container: HTMLElement;
  private items: NodeListOf<HTMLElement>;

  constructor(container: HTMLElement) {
    this.container = container;
    this.items = container.querySelectorAll('[data-accordion-item]');
    this.init();
  }

  private init(): void {
    this.items.forEach(item => {
      const trigger = item.querySelector('[data-accordion-trigger]') as HTMLElement;
      const content = item.querySelector('[data-accordion-content]') as HTMLElement;

      if (!trigger || !content) return;

      // Set initial state
      content.style.maxHeight = '0';
      content.style.overflow = 'hidden';
      content.style.transition = 'max-height 0.3s ease-out';

      // Toggle on click
      trigger.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-state') === 'open';

        // Close all other items (single open)
        this.items.forEach(otherItem => {
          if (otherItem !== item) {
            this.closeItem(otherItem);
          }
        });

        // Toggle current item
        if (isOpen) {
          this.closeItem(item);
        } else {
          this.openItem(item);
        }
      });
    });
  }

  private openItem(item: HTMLElement): void {
    const content = item.querySelector('[data-accordion-content]') as HTMLElement;
    const trigger = item.querySelector('[data-accordion-trigger]') as HTMLElement;

    item.setAttribute('data-state', 'open');
    trigger.setAttribute('aria-expanded', 'true');
    content.style.maxHeight = content.scrollHeight + 'px';
  }

  private closeItem(item: HTMLElement): void {
    const content = item.querySelector('[data-accordion-content]') as HTMLElement;
    const trigger = item.querySelector('[data-accordion-trigger]') as HTMLElement;

    item.setAttribute('data-state', 'closed');
    trigger.setAttribute('aria-expanded', 'false');
    content.style.maxHeight = '0';
  }
}

// Auto-init accordions on DOM ready
export function initAccordions(): void {
  const accordions = document.querySelectorAll('[data-accordion]');

  accordions.forEach(container => {
    new Accordion(container as HTMLElement);
  });
}

/**
 * VSL Player - VTurb SmartPlayer integration
 * Optimized loading for better performance
 */

const VTURB_PLAYER_ID = 'vid-693170b030e3e1f3170aac15';
const VTURB_SCRIPT_URL = 'https://scripts.converteai.net/de1f52b9-182e-4159-9b25-8c5e55b7fd12/players/693170b030e3e1f3170aac15/v4/player.js';

export function initVSLPlayer(): void {
  // Check if script already loaded
  const existingScript = document.querySelector(`script[src="${VTURB_SCRIPT_URL}"]`);
  if (existingScript) {
    return;
  }

  // Load VTurb player script
  const script = document.createElement('script');
  script.src = VTURB_SCRIPT_URL;
  script.async = true;
  script.defer = true;

  script.onload = () => {
    console.log('✅ VTurb player loaded');
  };

  script.onerror = () => {
    console.error('❌ Failed to load VTurb player');
  };

  document.head.appendChild(script);
}

export default function decorate(block) {
  // Add overlay div for darkening the background image
  const overlay = document.createElement('div');
  overlay.classList.add('hero-image-cta-overlay');
  block.prepend(overlay);
}

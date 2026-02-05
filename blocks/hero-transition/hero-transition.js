export default function decorate(block) {
  // Get all rows from block
  const rows = [...block.children];

  // Create the main structure
  const mediaContainer = document.createElement('div');
  mediaContainer.className = 'hero-transition-media-container';

  const mediaInner = document.createElement('div');
  mediaInner.className = 'hero-transition-media-inner';

  const glassWrapper = document.createElement('div');
  glassWrapper.className = 'hero-transition-glass-wrapper';

  // Process first row - the main media
  if (rows[0]) {
    const mainMedia = rows[0].querySelector('picture');
    if (mainMedia) {
      const mediaWrapper = document.createElement('div');
      mediaWrapper.className = 'hero-transition-media';
      mediaWrapper.appendChild(mainMedia.cloneNode(true));
      glassWrapper.appendChild(mediaWrapper);
    }
  }

  mediaInner.appendChild(glassWrapper);
  mediaContainer.appendChild(mediaInner);

  // Clear and rebuild block
  block.textContent = '';
  block.appendChild(mediaContainer);
}

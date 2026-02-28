export default function decorate(block) {
  // Get the first (only) row and cell
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture element (background image)
  const picture = cell.querySelector('picture');

  // Separate content elements from image
  const contentElements = [];
  [...cell.children].forEach((child) => {
    if (child.querySelector('picture') || child.tagName === 'PICTURE') {
      // Skip - will be used as background
    } else {
      contentElements.push(child);
    }
  });

  // Create background image container
  const bgContainer = document.createElement('div');
  bgContainer.classList.add('hero-background');
  if (picture) {
    bgContainer.append(picture);
  }

  // Create content overlay container
  const contentOverlay = document.createElement('div');
  contentOverlay.classList.add('hero-content');

  contentElements.forEach((el) => {
    contentOverlay.append(el);
  });

  // Style CTA links as buttons
  const ctas = contentOverlay.querySelectorAll('a');
  ctas.forEach((cta) => {
    cta.classList.add('hero-cta');
  });

  // Mark the subtitle paragraph (first p that is not a CTA and not an image wrapper)
  const paragraphs = contentOverlay.querySelectorAll('p');
  paragraphs.forEach((p) => {
    if (!p.querySelector('a') && !p.querySelector('picture')) {
      p.classList.add('hero-subtitle');
    }
  });

  // Clear block and rebuild structure
  block.textContent = '';
  block.append(bgContainer);
  block.append(contentOverlay);
}

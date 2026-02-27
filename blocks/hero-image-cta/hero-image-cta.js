export default function decorate(block) {
  // Get the first (and only) row/column content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');

  if (!col) return;

  // Find the image element and move it to be a background
  const picture = col.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      // Create a background image container
      const bgContainer = document.createElement('div');
      bgContainer.classList.add('hero-image-cta-bg');
      bgContainer.append(picture);
      block.prepend(bgContainer);
    }
  }

  // Create dark overlay
  const overlay = document.createElement('div');
  overlay.classList.add('hero-image-cta-overlay');
  block.append(overlay);

  // Wrap remaining content in a content container
  const content = document.createElement('div');
  content.classList.add('hero-image-cta-content');

  // Move remaining children from col into content wrapper
  while (col.firstChild) {
    content.append(col.firstChild);
  }

  block.append(content);

  // Clean up original row structure
  row.remove();
}

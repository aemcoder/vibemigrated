export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const col = row.querySelector(':scope > div');
  if (!col) return;

  // Find the picture element (background image)
  const picture = col.querySelector('picture');
  if (picture) {
    // Move picture to be a direct child of the block for background positioning
    block.prepend(picture);
    picture.classList.add('hero-bg');
    const img = picture.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }

  // Wrap remaining content in an overlay container
  const content = document.createElement('div');
  content.classList.add('hero-content');

  // Move all remaining children from col to content overlay
  while (col.firstChild) {
    content.appendChild(col.firstChild);
  }

  // Find the CTA link and style it
  const cta = content.querySelector('a');
  if (cta) {
    // Remove EDS-auto-added button classes, apply hero-specific class
    cta.classList.remove('button', 'primary', 'secondary', 'accent');
    cta.classList.add('hero-cta');
    // Wrap in a container for positioning
    const ctaWrapper = cta.closest('p') || cta.parentElement;
    if (ctaWrapper) {
      ctaWrapper.classList.add('hero-cta-wrapper');
    }
  }

  // Replace old structure with new
  block.innerHTML = '';
  if (picture) block.appendChild(picture);
  block.appendChild(content);
}

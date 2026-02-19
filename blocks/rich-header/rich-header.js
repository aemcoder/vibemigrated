export default function decorate(block) {
  // Get the first (only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture element
  const picture = cell.querySelector('picture');

  // Create background container with the picture
  const bgContainer = document.createElement('div');
  bgContainer.classList.add('rich-header-bg');

  if (picture) {
    // Remove picture from its parent (may be wrapped in a <p>)
    const picParent = picture.parentElement;
    picture.remove();
    if (picParent && picParent.tagName === 'P' && picParent.childNodes.length === 0) {
      picParent.remove();
    }
    bgContainer.appendChild(picture);
  }

  // Create content overlay with remaining content
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('rich-header-content');

  // Move all remaining children from cell to content wrapper
  while (cell.firstChild) {
    contentWrapper.appendChild(cell.firstChild);
  }

  // Add arrow to CTA button
  const ctaLink = contentWrapper.querySelector('.button-container a, a.button');
  if (ctaLink) {
    const arrow = document.createElement('span');
    arrow.classList.add('rich-header-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    ctaLink.appendChild(arrow);
  }

  // Clear the block and rebuild
  block.textContent = '';
  block.appendChild(bgContainer);
  block.appendChild(contentWrapper);
}

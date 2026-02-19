export default function decorate(block) {
  // Get the first (only) row and cell
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture element (background image)
  const picture = cell.querySelector('picture');

  if (picture) {
    // Move picture out of its paragraph wrapper if it's in one
    const picParent = picture.parentElement;
    if (picParent.tagName === 'P') {
      picParent.remove();
    }

    // Create background image container
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('rich-header-bg');
    bgContainer.append(picture);
    block.prepend(bgContainer);
  }

  // Wrap remaining content in an overlay container
  const content = document.createElement('div');
  content.classList.add('rich-header-content');

  // Move all remaining children from the cell to the overlay
  while (cell.firstChild) {
    content.append(cell.firstChild);
  }

  // Add arrow icon to the CTA button
  const ctaLink = content.querySelector('a');
  if (ctaLink) {
    const arrow = document.createElement('span');
    arrow.classList.add('rich-header-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    ctaLink.append(arrow);
  }

  // Replace cell contents with the overlay
  cell.innerHTML = '';
  cell.append(content);
}

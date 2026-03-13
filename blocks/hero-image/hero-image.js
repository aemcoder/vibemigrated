/*
 * Hero Image Block
 * A full-width hero with background image and text overlay with CTA buttons
 */

export default function decorate(block) {
  // Get the first (only) row/cell
  const cell = block.querySelector(':scope > div > div');
  if (!cell) return;

  // Find the picture element and promote it to background
  const picture = cell.querySelector('picture');
  if (picture) {
    picture.classList.add('hero-image-bg');
    // Move picture to be a direct child of the block for absolute positioning
    block.prepend(picture);
  }

  // Wrap remaining content in a content container
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-image-content');

  // Move all remaining children from the cell to the content wrapper
  while (cell.firstChild) {
    contentWrapper.append(cell.firstChild);
  }

  // Remove the empty row structure
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => row.remove());

  // Re-add picture and content wrapper directly to block
  if (picture) block.prepend(picture);
  block.append(contentWrapper);

  // Style CTA buttons - strong > a = primary, plain a = secondary
  const buttons = contentWrapper.querySelectorAll('a');
  buttons.forEach((btn) => {
    const isStrong = btn.closest('strong');
    if (isStrong) {
      btn.classList.add('button', 'primary');
      // Unwrap from strong
      const p = isStrong.closest('p');
      if (p) {
        p.classList.add('button-wrapper');
      }
    } else {
      btn.classList.add('button', 'secondary');
      const p = btn.closest('p');
      if (p) {
        p.classList.add('button-wrapper');
      }
    }
  });
}

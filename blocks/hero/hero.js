export default function decorate(block) {
  // Get the first (only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Extract the picture element for use as background
  const picture = cell.querySelector('picture');
  if (picture) {
    picture.classList.add('hero-bg');
    block.prepend(picture);
  }

  // Wrap remaining content as overlay
  const content = document.createElement('div');
  content.classList.add('hero-content');

  // Move all remaining children from cell to content wrapper
  while (cell.firstChild) {
    content.appendChild(cell.firstChild);
  }

  // Style the CTA link as a button
  const ctaLink = content.querySelector('a');
  if (ctaLink) {
    const ctaWrapper = ctaLink.closest('p');
    if (ctaWrapper) {
      ctaWrapper.classList.add('hero-cta');
    }
    ctaLink.classList.add('hero-button');
  }

  // Clear the block and rebuild
  block.textContent = '';
  if (picture) block.appendChild(picture);
  block.appendChild(content);
}

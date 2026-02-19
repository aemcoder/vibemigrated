/**
 * Hero Banner block decoration.
 * Restructures content into full-bleed image with overlaid text card.
 * @param {Element} block - The hero-banner block element
 */
export default function decorate(block) {
  // Get the first (only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Extract elements
  const picture = cell.querySelector('picture');
  const h1 = cell.querySelector('h1');
  const paragraphs = [...cell.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));

  // Clear the block
  block.textContent = '';

  // Create image container
  const imageContainer = document.createElement('div');
  imageContainer.classList.add('hero-banner-image');
  if (picture) {
    imageContainer.appendChild(picture);
  }

  // Create text overlay card
  const textContainer = document.createElement('div');
  textContainer.classList.add('hero-banner-content');

  if (h1) textContainer.appendChild(h1);
  paragraphs.forEach((p) => textContainer.appendChild(p));

  block.appendChild(imageContainer);
  block.appendChild(textContainer);
}

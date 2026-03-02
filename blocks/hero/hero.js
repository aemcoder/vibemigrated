export default function decorate(block) {
  // Get the first (only) row and cell
  const row = block.querySelector(':scope > div');
  const cell = row ? row.querySelector(':scope > div') : null;
  if (!cell) return;

  // Extract the picture element for background image usage
  const picture = cell.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      // Set the image as a background on the block
      block.style.backgroundImage = `url('${img.src}')`;
    }
    // Remove picture from content flow — it's now the background
    picture.remove();
  }

  // Wrap remaining content in an overlay container
  const overlay = document.createElement('div');
  overlay.classList.add('hero-overlay');

  // Move all remaining children into the overlay
  while (cell.firstChild) {
    overlay.appendChild(cell.firstChild);
  }

  // Style CTA buttons
  overlay.querySelectorAll('a').forEach((a) => {
    a.classList.add('hero-cta');
    // Add arrow
    const arrow = document.createElement('span');
    arrow.classList.add('hero-cta-arrow');
    arrow.textContent = '\u203A';
    a.appendChild(arrow);
  });

  cell.appendChild(overlay);
}

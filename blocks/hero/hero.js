export default function decorate(block) {
  // Get the first (only) row content
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Extract the picture element for background image
  const picture = cell.querySelector('picture');
  const img = picture?.querySelector('img');

  if (img) {
    // Set background image from the img src
    block.style.backgroundImage = `url('${img.src}')`;
    // Remove the picture paragraph from content flow
    const picParent = picture.closest('p') || picture.parentElement;
    if (picParent && picParent !== cell) {
      picParent.remove();
    } else if (picture) {
      picture.remove();
    }
  }

  // Wrap remaining content in an overlay div
  const overlay = document.createElement('div');
  overlay.className = 'hero-overlay';

  const content = document.createElement('div');
  content.className = 'hero-content';

  // Move all remaining children to the content wrapper
  while (cell.firstChild) {
    content.appendChild(cell.firstChild);
  }

  // Style the CTA link as a button
  const ctaLink = content.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('hero-cta');
    // Add arrow indicator
    const arrow = document.createElement('span');
    arrow.className = 'hero-cta-arrow';
    arrow.textContent = '›';
    ctaLink.appendChild(arrow);
  }

  overlay.appendChild(content);
  cell.appendChild(overlay);
}

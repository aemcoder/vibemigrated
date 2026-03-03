export default function decorate(block) {
  // Get the first (only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture element and move it to be a background image
  const picture = cell.querySelector('picture');
  if (picture) {
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-bg');
    bgContainer.append(picture);
    block.prepend(bgContainer);
  }

  // Wrap remaining content as overlay
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-content');

  // Move all remaining children from cell into content wrapper
  while (cell.firstChild) {
    contentWrapper.append(cell.firstChild);
  }

  // Find the CTA link and add arrow indicator
  const ctaLink = contentWrapper.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('hero-cta');
  }

  // Find subtitle (first p that's not a button container and not empty)
  const paragraphs = contentWrapper.querySelectorAll('p');
  paragraphs.forEach((p) => {
    if (!p.querySelector('a') && !p.querySelector('picture') && p.textContent.trim()) {
      p.classList.add('hero-subtitle');
    }
  });

  // Replace original row content with the overlay
  row.innerHTML = '';
  row.append(contentWrapper);
}

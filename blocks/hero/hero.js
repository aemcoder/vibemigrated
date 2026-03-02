export default function decorate(block) {
  // Get the first row/cell content
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture element for the background image
  const picture = cell.querySelector('picture');
  const img = picture?.querySelector('img');

  if (picture && img) {
    // Move picture to be a direct child of block for background positioning
    block.prepend(picture);
    picture.classList.add('hero-bg');

    // Remove the now-empty paragraph that contained the picture
    const emptyP = cell.querySelector('p:empty');
    if (emptyP) emptyP.remove();
  }

  // Wrap remaining content in an overlay container
  const overlay = document.createElement('div');
  overlay.classList.add('hero-content');

  // Move all remaining children into the overlay
  while (cell.firstChild) {
    overlay.appendChild(cell.firstChild);
  }

  // Find the CTA link and add button styling
  const ctaLink = overlay.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('hero-cta');
    // Wrap in a div for positioning
    const ctaWrapper = document.createElement('div');
    ctaWrapper.classList.add('hero-cta-wrapper');
    ctaLink.parentElement.replaceWith(ctaWrapper);
    ctaWrapper.appendChild(ctaLink);
  }

  // Find subtitle/strapline paragraph (the one that's not a button wrapper)
  const paragraphs = overlay.querySelectorAll('p');
  paragraphs.forEach((p) => {
    if (!p.querySelector('a') && !p.classList.contains('button-wrapper')) {
      p.classList.add('hero-strapline');
    }
  });

  // Replace original cell content with overlay
  cell.innerHTML = '';
  cell.appendChild(overlay);
}

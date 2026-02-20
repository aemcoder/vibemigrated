export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Extract the picture element for background
  const picture = cell.querySelector('picture');
  if (picture) {
    // Create background wrapper
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('hero-background');
    bgWrapper.append(picture);
    block.prepend(bgWrapper);
  }

  // Wrap remaining content
  const content = document.createElement('div');
  content.classList.add('hero-content');

  // Move remaining children from cell to content wrapper
  while (cell.firstChild) {
    content.append(cell.firstChild);
  }

  // Find the strapline (first p that's not a button container)
  const paragraphs = content.querySelectorAll('p');
  paragraphs.forEach((p) => {
    if (!p.querySelector('a') && !p.querySelector('picture')) {
      p.classList.add('hero-strapline');
    }
    if (p.querySelector('a.button')) {
      p.classList.add('hero-cta');
    }
  });

  cell.append(content);
}

export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Extract picture and heading elements
  const picture = cell.querySelector('picture');
  const heading = cell.querySelector('h1, h2, h3');

  if (picture) {
    // Create image wrapper for background
    const imgWrapper = document.createElement('div');
    imgWrapper.classList.add('hero-image');
    imgWrapper.append(picture);
    block.prepend(imgWrapper);
  }

  if (heading) {
    // Create content overlay
    const contentWrapper = document.createElement('div');
    contentWrapper.classList.add('hero-content');
    contentWrapper.append(heading);
    block.append(contentWrapper);
  }

  // Remove the original row structure
  if (row) row.remove();
}

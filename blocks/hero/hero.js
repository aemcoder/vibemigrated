export default function decorate(block) {
  // Get the first (only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture and heading
  const picture = cell.querySelector('picture');
  const heading = cell.querySelector('h1, h2, h3');

  if (picture) {
    // Create image wrapper for background
    const imageWrapper = document.createElement('div');
    imageWrapper.classList.add('hero-image');
    imageWrapper.append(picture);
    block.prepend(imageWrapper);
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

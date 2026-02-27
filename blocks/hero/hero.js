export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Extract picture element
  const picture = cell.querySelector('picture');
  const h1 = cell.querySelector('h1');

  // Create image panel (left side)
  const imagePanel = document.createElement('div');
  imagePanel.className = 'hero-image';

  if (picture) {
    const pictureParent = picture.parentElement;
    imagePanel.appendChild(picture);
    // Remove empty wrapper <p> if left behind
    if (pictureParent && pictureParent.tagName === 'P' && !pictureParent.childNodes.length) {
      pictureParent.remove();
    }
  }

  // Create heading overlay on image ("Recipe Center")
  if (h1) {
    const overlay = document.createElement('div');
    overlay.className = 'hero-overlay';
    overlay.appendChild(h1);
    imagePanel.appendChild(overlay);
  }

  // Content panel wraps all remaining elements (right side)
  const contentPanel = document.createElement('div');
  contentPanel.className = 'hero-content';

  while (cell.firstChild) {
    contentPanel.appendChild(cell.firstChild);
  }

  // Rebuild block row with two panels
  row.textContent = '';
  row.appendChild(imagePanel);
  row.appendChild(contentPanel);
}

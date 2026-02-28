export default function decorate(block) {
  // Get the first (only) row
  const row = block.children[0];
  if (!row) return;
  const col = row.children[0];
  if (!col) return;

  // Find the image and move it to be a background
  const picture = col.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.classList.add('fresh-looks-bg');
    }
    // Move picture to be direct child of block for absolute positioning
    block.prepend(picture);
  }

  // Wrap remaining content in an overlay container
  const overlay = document.createElement('div');
  overlay.classList.add('fresh-looks-overlay');

  // Move all children of col into overlay
  while (col.firstChild) {
    overlay.appendChild(col.firstChild);
  }
  col.appendChild(overlay);

  // Style buttons
  const buttons = block.querySelectorAll('.button-container a, p > a');
  buttons.forEach((btn) => {
    btn.classList.add('fresh-looks-btn');
  });
}

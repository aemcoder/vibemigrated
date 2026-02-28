export default function decorate(block) {
  // Each row in the block contains a single image wrapped in a picture element.
  // Unwrap the nested divs so we get a flat grid of image containers.
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    // Each row has one cell with a picture > img
    if (cells.length === 1) {
      const cell = cells[0];
      const picture = cell.querySelector('picture');
      if (picture) {
        const img = picture.querySelector('img');
        if (img) {
          img.setAttribute('loading', 'lazy');
        }
        // Replace the row content with just the picture element wrapped in a grid item div
        row.textContent = '';
        row.appendChild(picture);
        row.className = 'image-gallery-grid-item';
      }
    }
  });
}

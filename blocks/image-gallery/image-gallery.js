export default function decorate(block) {
  // Get all rows (each row contains one image)
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('image-gallery-item');
    // Each row has a single cell with a picture > img
    const cell = row.querySelector(':scope > div');
    if (cell) {
      cell.classList.add('image-gallery-card');
    }
    // Ensure images have proper attributes
    const img = row.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'lazy');
    }
  });
}

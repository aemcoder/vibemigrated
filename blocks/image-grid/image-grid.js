export default function decorate(block) {
  // Each row contains a single cell with a picture/img.
  // Add semantic classes and set eager loading for visible images.
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('image-grid-item');
    const img = row.querySelector('img');
    if (img) {
      img.loading = 'eager';
    }
  });
}

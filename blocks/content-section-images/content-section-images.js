export default function decorate(block) {
  // Each row becomes a set of columns
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('content-section-images-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('content-section-images-col');
      // Optimize images
      const img = col.querySelector('img');
      if (img) {
        img.loading = 'eager';
      }
    });
  });
}

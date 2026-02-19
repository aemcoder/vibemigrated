export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  rows.forEach((row) => {
    // Add grid-row class for styling
    row.classList.add('image-grid-row');

    // Get columns in this row
    const columns = [...row.children];
    columns.forEach((col) => {
      col.classList.add('image-grid-item');

      // Ensure images are properly wrapped
      const img = col.querySelector('img');
      if (img) {
        img.classList.add('image-grid-img');
      }
    });
  });
}

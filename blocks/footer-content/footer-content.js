export default function decorate(block) {
  // Get all direct children (rows) - we expect a single row with multiple column divs
  const rows = [...block.children];

  if (rows.length === 1) {
    // Single row containing all columns
    const row = rows[0];
    const columns = [...row.children];

    // Mark first column as logo column
    if (columns.length > 0) {
      columns[0].classList.add('footer-content-logo');
    }

    // Mark remaining columns as link columns
    columns.slice(1).forEach((col) => {
      col.classList.add('footer-content-links');

      // Style the eyebrow/category label paragraphs
      const eyebrow = col.querySelector('p');
      if (eyebrow) {
        eyebrow.classList.add('footer-content-category');
      }
    });
  }
}

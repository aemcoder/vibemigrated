export default function decorate(block) {
  // Get all direct children (rows)
  const rows = [...block.children];

  if (rows.length === 0) return;

  // First row is the search header
  if (rows[0]) {
    rows[0].classList.add('footer-main-header');
    const searchInput = rows[0].querySelector('input');
    if (searchInput) {
      searchInput.classList.add('footer-search-field');
    }
  }

  // Second row contains the link columns
  if (rows[1]) {
    const columnsRow = rows[1];
    columnsRow.classList.add('footer-main-columns');

    // Process each column
    const columns = [...columnsRow.children];
    columns.forEach((column) => {
      column.classList.add('footer-main-column');

      // Find all paragraphs
      const paragraphs = column.querySelectorAll('p');
      paragraphs.forEach((p) => {
        // Check if this is a heading (has strong/b tag without a link)
        const strong = p.querySelector('strong, b');
        const link = p.querySelector('a');

        if (strong && !link) {
          p.classList.add('footer-column-heading');
        } else if (link) {
          p.classList.add('footer-link-item');
        }
      });
    });
  }

  // Third row is the disclaimer
  if (rows[2]) {
    rows[2].classList.add('footer-main-disclaimer');
  }
}

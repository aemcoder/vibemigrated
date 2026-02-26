export default function decorate(block) {
  // Each row in the block represents a content section (copyright, links, trademark, logo)
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    // Unwrap single-cell rows to simplify DOM
    if (cells.length === 1) {
      const cell = cells[0];
      // Move cell's children directly into the row
      while (cell.firstChild) {
        row.appendChild(cell.firstChild);
      }
      cell.remove();
    }
  });

  // Add semantic classes to rows for styling
  if (rows[0]) rows[0].classList.add('footer-links-copyright');
  if (rows[1]) rows[1].classList.add('footer-links-nav');
  if (rows[2]) rows[2].classList.add('footer-links-trademark');
  if (rows[3]) rows[3].classList.add('footer-links-logo');
}

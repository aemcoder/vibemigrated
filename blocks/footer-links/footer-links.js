export default function decorate(block) {
  // Each direct child div is a row of link columns
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    // Each child div within a row is a column
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('footer-links-column');
    });
  });
}

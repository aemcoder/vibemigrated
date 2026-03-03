export default function decorate(block) {
  // Add column classes for layout identification
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    row.classList.add(`columns-${cols.length}-cols`);

    // Mark first column as brand column (logo + social)
    if (cols.length > 0) {
      cols[0].classList.add('footer-links-brand');
    }

    // Mark remaining columns as nav columns
    [...cols].slice(1).forEach((col) => {
      col.classList.add('footer-links-nav');
    });
  });
}

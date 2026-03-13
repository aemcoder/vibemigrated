export default function decorate(block) {
  // The block contains a single row with 4 columns (divs), each containing h3 + ul
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-offerings-grid');
    const columns = row.querySelectorAll(':scope > div');
    columns.forEach((col) => {
      col.classList.add('footer-offerings-column');
    });
  }
}

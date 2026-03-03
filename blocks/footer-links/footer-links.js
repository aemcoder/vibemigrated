export default function decorate(block) {
  // The block contains one row with 4 columns (divs) representing footer nav sections
  // Each column has: h2 heading + ul list of links
  // EDS columns decoration wraps each cell in a div, so we work with that structure

  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
    const columns = row.querySelectorAll(':scope > div');
    columns.forEach((col) => {
      col.classList.add('footer-links-column');
    });
  }
}

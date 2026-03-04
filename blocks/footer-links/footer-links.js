export default function decorate(block) {
  // Get the single row containing all columns
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
    // Add classes to each column
    const columns = row.querySelectorAll(':scope > div');
    columns.forEach((col, index) => {
      col.classList.add('footer-links-col');
      if (index === 0) col.classList.add('footer-links-col-info');
      if (index === 1) col.classList.add('footer-links-col-resources');
      if (index === 2) col.classList.add('footer-links-col-quicklinks');
      if (index === 3) col.classList.add('footer-links-col-social');
    });
  }
}

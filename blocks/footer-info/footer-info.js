export default function decorate(block) {
  // Add semantic structure for the 4-column footer layout
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    cols.forEach((col, index) => {
      if (index === 0) col.classList.add('footer-info-websites');
      if (index === 1) col.classList.add('footer-info-resources');
      if (index === 2) col.classList.add('footer-info-quicklinks');
      if (index === 3) col.classList.add('footer-info-social');
    });
  });
}

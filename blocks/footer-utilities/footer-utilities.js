export default function decorate(block) {
  // Get all rows (direct children divs)
  const rows = [...block.children];

  // This block is a single-row, 3-column layout:
  // Column 1: Logo image
  // Column 2: Utility links list
  // Column 3: Copyright text

  if (rows.length === 1) {
    // Single row with columns inside
    const cols = [...rows[0].children];
    cols.forEach((col, index) => {
      if (index === 0) col.classList.add('footer-utilities-logo');
      if (index === 1) col.classList.add('footer-utilities-links');
      if (index === 2) col.classList.add('footer-utilities-copyright');
    });
  } else {
    // Multiple rows treated as columns
    rows.forEach((row, index) => {
      const col = row.querySelector(':scope > div') || row;
      if (index === 0) col.classList.add('footer-utilities-logo');
      if (index === 1) col.classList.add('footer-utilities-links');
      if (index === 2) col.classList.add('footer-utilities-copyright');
    });
  }

  // Hide the h4 "utility links" heading visually (keep for accessibility)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }
}

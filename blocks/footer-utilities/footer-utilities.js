export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-utilities-row');
    const cols = row.querySelectorAll(':scope > div');
    cols.forEach((col, i) => {
      col.classList.add('footer-utilities-col');
      if (i === 0) col.classList.add('footer-utilities-logo');
      if (i === 1) col.classList.add('footer-utilities-links');
      if (i === 2) col.classList.add('footer-utilities-copyright');
    });
  }

  // Hide the heading visually (screen-reader only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }
}

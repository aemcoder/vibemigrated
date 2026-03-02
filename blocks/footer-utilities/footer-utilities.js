export default function decorate(block) {
  // The block has a single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');

  // Column 1: Logo
  if (columns[0]) {
    columns[0].classList.add('footer-utilities-logo');
  }

  // Column 2: Links
  if (columns[1]) {
    columns[1].classList.add('footer-utilities-links');
    // Hide the heading visually (it's for screen readers only)
    const heading = columns[1].querySelector('h4');
    if (heading) {
      heading.classList.add('sr-only');
    }
  }

  // Column 3: Copyright
  if (columns[2]) {
    columns[2].classList.add('footer-utilities-copyright');
  }
}

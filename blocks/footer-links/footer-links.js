export default function decorate(block) {
  // The block has one row with three columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');

  if (columns.length >= 1) {
    columns[0].classList.add('footer-links-logo');
  }
  if (columns.length >= 2) {
    columns[1].classList.add('footer-links-nav');
    // Hide the "utility links" heading visually (screen-reader only)
    const heading = columns[1].querySelector('h4');
    if (heading) {
      heading.classList.add('sr-only');
    }
    // Flatten the list into inline links
    const list = columns[1].querySelector('ul');
    if (list) {
      list.classList.add('footer-links-list');
    }
  }
  if (columns.length >= 3) {
    columns[2].classList.add('footer-links-copyright');
  }
}

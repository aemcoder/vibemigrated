export default function decorate(block) {
  // The block has a single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');

  if (columns.length >= 1) {
    columns[0].classList.add('utility-links-logo');
  }
  if (columns.length >= 2) {
    columns[1].classList.add('utility-links-nav');
    // Hide the heading visually (it's "utility links" — screen-reader only)
    const heading = columns[1].querySelector('h4');
    if (heading) {
      heading.classList.add('sr-only');
    }
  }
  if (columns.length >= 3) {
    columns[2].classList.add('utility-links-copyright');
  }
}

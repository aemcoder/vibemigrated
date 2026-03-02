export default function decorate(block) {
  // The block has a single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 1) cols[0].classList.add('footer-links-logo');
    if (cols.length >= 2) cols[1].classList.add('footer-links-nav');
    if (cols.length >= 3) cols[2].classList.add('footer-links-copyright');
  }

  // Hide the h4 heading visually (screen-reader only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }

  // Make links list horizontal
  const list = block.querySelector('ul');
  if (list) {
    list.classList.add('footer-links-list');
  }
}

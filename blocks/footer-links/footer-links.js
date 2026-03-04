export default function decorate(block) {
  // The block has one row with three columns: logo, utility links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');

  if (columns.length >= 1) columns[0].classList.add('footer-links-logo');
  if (columns.length >= 2) columns[1].classList.add('footer-links-nav');
  if (columns.length >= 3) columns[2].classList.add('footer-links-copyright');

  // Hide the h4 visually (it's for screen readers / accessibility only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }

  // Make the utility links list horizontal
  const list = block.querySelector('ul');
  if (list) {
    list.classList.add('footer-links-list');
  }
}

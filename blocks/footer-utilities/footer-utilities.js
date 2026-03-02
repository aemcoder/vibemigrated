export default function decorate(block) {
  // The block has a single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');
  if (columns.length >= 1) columns[0].classList.add('footer-utilities-logo');
  if (columns.length >= 2) columns[1].classList.add('footer-utilities-links');
  if (columns.length >= 3) columns[2].classList.add('footer-utilities-copyright');

  // Visually hide the h4 (screen-reader only)
  const h4 = block.querySelector('h4');
  if (h4) {
    h4.classList.add('sr-only');
  }

  // Make the link list horizontal
  const ul = block.querySelector('ul');
  if (ul) {
    ul.classList.add('footer-utilities-link-list');
  }
}

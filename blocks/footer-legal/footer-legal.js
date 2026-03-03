export default function decorate(block) {
  // The block has one row with 3 columns: logo | links | copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');
  if (columns.length >= 3) {
    columns[0].classList.add('footer-legal-logo');
    columns[1].classList.add('footer-legal-links');
    columns[2].classList.add('footer-legal-copyright');
  }

  // Hide the "utility links" heading (screen-reader label, not visible)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }

  // Make links list horizontal
  const list = block.querySelector('ul');
  if (list) {
    list.classList.add('footer-legal-link-list');
  }
}

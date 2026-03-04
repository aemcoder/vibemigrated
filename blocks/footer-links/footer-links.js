export default function decorate(block) {
  // Get the single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');

  // Tag columns with semantic classes
  if (columns[0]) columns[0].classList.add('footer-links-logo');
  if (columns[1]) columns[1].classList.add('footer-links-nav');
  if (columns[2]) columns[2].classList.add('footer-links-copyright');

  // Hide the "utility links" heading visually (screen-reader only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }

  // Make the link list horizontal
  const list = block.querySelector('ul');
  if (list) {
    list.classList.add('footer-links-list');
  }
}

export default function decorate(block) {
  // Get the single row (the 3-column layout)
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');

    const columns = row.querySelectorAll(':scope > div');
    if (columns.length >= 1) columns[0].classList.add('footer-links-logo');
    if (columns.length >= 2) columns[1].classList.add('footer-links-nav');
    if (columns.length >= 3) columns[2].classList.add('footer-links-copyright');
  }

  // Make the h4 visually hidden (screen-reader only label)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }

  // Make utility links list horizontal
  const linkList = block.querySelector('ul');
  if (linkList) {
    linkList.classList.add('footer-links-list');
  }
}

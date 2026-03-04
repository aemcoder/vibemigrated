export default function decorate(block) {
  // The block contains a single row with 3 columns: logo, links, copyright
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-utility-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 1) cols[0].classList.add('footer-utility-logo');
    if (cols.length >= 2) cols[1].classList.add('footer-utility-links');
    if (cols.length >= 3) cols[2].classList.add('footer-utility-copyright');
  }

  // The h4 "utility links" heading is for accessibility only — hide visually
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }
}

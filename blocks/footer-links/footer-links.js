export default function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 1) cols[0].classList.add('footer-links-logo');
    if (cols.length >= 2) cols[1].classList.add('footer-links-nav');
    if (cols.length >= 3) cols[2].classList.add('footer-links-copyright');
  });

  // Hide the heading visually (screen-reader only)
  const heading = block.querySelector('h4');
  if (heading) heading.classList.add('sr-only');
}

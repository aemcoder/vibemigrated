export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-utilities-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 1) cols[0].classList.add('footer-utilities-logo');
    if (cols.length >= 2) {
      cols[1].classList.add('footer-utilities-links');
      const h4 = cols[1].querySelector('h4');
      if (h4) h4.classList.add('sr-only');
    }
    if (cols.length >= 3) cols[2].classList.add('footer-utilities-copyright');
  }
}

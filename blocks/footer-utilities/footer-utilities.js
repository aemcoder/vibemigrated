export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-utilities-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 3) {
      cols[0].classList.add('footer-utilities-logo');
      cols[1].classList.add('footer-utilities-links');
      cols[2].classList.add('footer-utilities-copyright');
    }
  }

  // Make links inline in the utility links list
  const list = block.querySelector('ul');
  if (list) {
    list.classList.add('footer-utilities-list');
  }
}

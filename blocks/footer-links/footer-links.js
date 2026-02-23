export default function decorate(block) {
  // Add semantic structure to columns
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
    [...row.children].forEach((col, i) => {
      col.classList.add('footer-links-col');
      if (i === 0) {
        col.classList.add('footer-links-brand');
      } else {
        col.classList.add('footer-links-nav');
      }
    });
  }

  // Style social links in the first column (brand column)
  const brandCol = block.querySelector('.footer-links-brand');
  if (brandCol) {
    const ul = brandCol.querySelector('ul');
    if (ul) {
      ul.classList.add('footer-links-social');
    }
  }
}

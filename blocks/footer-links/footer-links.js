export default function decorate(block) {
  // The block has a single row with 4 columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('footer-links-row');

  const columns = [...row.children];
  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('footer-links-brand');
    } else {
      col.classList.add('footer-links-nav');
    }
  });

  // Style the social icons row
  const brandCol = columns[0];
  if (brandCol) {
    const paragraphs = brandCol.querySelectorAll('p');
    if (paragraphs.length >= 1) {
      paragraphs[0].classList.add('footer-links-logo');
    }
    if (paragraphs.length >= 2) {
      paragraphs[1].classList.add('footer-links-social');
    }
  }
}

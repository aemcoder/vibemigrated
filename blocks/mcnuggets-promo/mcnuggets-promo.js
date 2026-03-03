export default function decorate(block) {
  const columns = [...block.children];
  columns.forEach((row) => {
    row.classList.add('mcnuggets-promo-row');
    [...row.children].forEach((col, index) => {
      col.classList.add('mcnuggets-promo-col');
      if (col.querySelector('picture')) {
        col.classList.add('mcnuggets-promo-image');
      } else {
        col.classList.add('mcnuggets-promo-content');
      }
    });
  });
}

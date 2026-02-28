export default function decorate(block) {
  // The block already has rows (each <div> child is a row)
  // We need a single row with 4 columns for this footer layout
  const rows = [...block.children];
  if (rows.length === 1) {
    const columns = rows[0];
    columns.classList.add('footer-links-row');
    [...columns.children].forEach((col) => {
      col.classList.add('footer-links-col');
    });
  }

  // Mark the first column as the brand column (logo + social icons)
  const firstCol = block.querySelector('.footer-links-col');
  if (firstCol) {
    firstCol.classList.add('footer-links-brand');
    // Style the social links list
    const ul = firstCol.querySelector('ul');
    if (ul) {
      ul.classList.add('footer-links-social');
    }
  }
}

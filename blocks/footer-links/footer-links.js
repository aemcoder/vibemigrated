export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const columns = [...row.children];
    columns.forEach((col, index) => {
      col.classList.add('footer-links-col');
      col.classList.add(`footer-links-col-${index + 1}`);
    });
  });
}

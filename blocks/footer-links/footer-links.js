export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = [...row.children];
    cols.forEach((col, index) => {
      col.classList.add('footer-links-col');
      if (index === 0) {
        col.classList.add('footer-links-brand');
      }
    });
  });
}

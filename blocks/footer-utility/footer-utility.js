export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-utility-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('footer-utility-col');
    });
  });
}

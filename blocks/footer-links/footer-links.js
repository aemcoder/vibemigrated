export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = [...row.children];
    cols.forEach((col, index) => {
      col.classList.add('footer-links-col');
      if (index === 0) col.classList.add('footer-links-info');
      if (index === 1) col.classList.add('footer-links-resources');
      if (index === 2) col.classList.add('footer-links-quicklinks');
      if (index === 3) col.classList.add('footer-links-social');
    });
  });
}

export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('footer-links-row');

  const cols = [...row.children];
  const colNames = ['info', 'resources', 'quicklinks', 'social'];
  cols.forEach((col, i) => {
    col.classList.add('footer-links-col');
    if (colNames[i]) col.classList.add(`footer-links-col--${colNames[i]}`);
  });
}

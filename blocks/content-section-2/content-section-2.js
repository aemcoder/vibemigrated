export default function decorate(block) {
  // Each row becomes a flex row; each cell becomes a column
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('content-section-2-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('content-section-2-col');
    });
  });
}

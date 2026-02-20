export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('content-block-2-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('content-block-2-col');
      // Ensure images inside picture elements get proper treatment
      const img = col.querySelector('img');
      if (img) {
        col.classList.add('content-block-2-image');
      }
    });
  });
}

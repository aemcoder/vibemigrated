export default function decorate(block) {
  // Each row in the block represents one text column
  const rows = [...block.children];
  const columns = document.createElement('div');
  columns.classList.add('text-columns-grid');

  rows.forEach((row) => {
    const col = document.createElement('div');
    col.classList.add('text-columns-item');

    // Get the inner content div (first cell)
    const cell = row.querySelector(':scope > div');
    if (cell) {
      col.innerHTML = cell.innerHTML;
    }

    columns.appendChild(col);
  });

  block.textContent = '';
  block.appendChild(columns);
}

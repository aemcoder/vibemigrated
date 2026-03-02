export default function decorate(block) {
  const cells = [...block.children];
  const cellTypes = ['quote', 'inclusion', 'stats', 'cell-therapy', 'discovery', 'sustainability', 'media'];

  cells.forEach((cell, i) => {
    cell.classList.add('articles-grid-cell');
    if (cellTypes[i]) {
      cell.classList.add(`articles-grid-cell--${cellTypes[i]}`);
    }

    const columns = [...cell.children];
    if (columns[0]) columns[0].classList.add('cell-image');
    if (columns[1]) columns[1].classList.add('cell-content');
  });
}

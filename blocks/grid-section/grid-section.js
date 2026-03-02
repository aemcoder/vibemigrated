export default function decorate(block) {
  const cells = [...block.children];
  const cellNames = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'];

  cells.forEach((cell, index) => {
    const name = cellNames[index] || `c${index}`;
    cell.classList.add('grid-section-cell', `grid-section-cell-${name}`);

    const columns = [...cell.children];
    if (columns[0]) columns[0].classList.add('grid-section-cell-image');
    if (columns[1]) columns[1].classList.add('grid-section-cell-content');

    // Set up image as background for overlay cells
    const img = columns[0]?.querySelector('img');
    if (img) {
      cell.style.backgroundImage = `url('${img.src}')`;
      cell.classList.add('grid-section-cell-has-image');
    }

    // Stat cell (c2) — special navy stat block
    if (index === 2) {
      cell.classList.add('grid-section-cell-stat');
      const h2 = cell.querySelector('h2');
      if (h2) h2.classList.add('grid-section-stat-number');
    }

    // Quote cell (c0) — CEO quote
    if (index === 0) {
      cell.classList.add('grid-section-cell-quote');
      const em = cell.querySelector('em');
      if (em) em.classList.add('grid-section-cite');
    }
  });
}

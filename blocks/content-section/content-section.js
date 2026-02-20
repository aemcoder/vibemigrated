export default function decorate(block) {
  const cells = [...block.children];

  cells.forEach((cell, index) => {
    cell.classList.add('content-section-cell', `cell-${index}`);

    const cols = [...cell.children];

    if (cols.length >= 2) {
      const imgCol = cols[0];
      const textCol = cols[1];
      const img = imgCol.querySelector('img');

      if (img) {
        imgCol.classList.add('cell-image');
        textCol.classList.add('cell-content');
      }
    } else if (cols.length === 1) {
      cols[0].classList.add('cell-content');
    }
  });
}

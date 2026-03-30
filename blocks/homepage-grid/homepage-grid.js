export default async function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add(`grid-item-${index}`);
    const cells = [...row.children];

    // For image+text rows: set up the image cell and text overlay
    if (cells.length === 2) {
      const [imgCell, textCell] = cells;
      imgCell.classList.add('grid-item-image');
      textCell.classList.add('grid-item-content');

      // Ensure picture/img fill the container
      const pic = imgCell.querySelector('picture');
      if (pic) {
        const img = pic.querySelector('img');
        if (img) {
          img.loading = 'eager';
        }
      }
    }

    // Stats block (row 2, index 2) — single cell
    if (index === 2 && cells.length === 1) {
      cells[0].classList.add('grid-item-stats');
    }
  });
}

export default function decorate(block) {
  const rows = [...block.children];

  // First row is the intro section
  if (rows.length > 0) {
    rows[0].classList.add('support-cards-intro');
  }

  // Remaining rows are individual cards — wrap them in a grid container
  if (rows.length > 1) {
    const grid = document.createElement('div');
    grid.classList.add('support-cards-grid');

    rows.slice(1).forEach((row) => {
      row.classList.add('support-cards-card');
      grid.appendChild(row);
    });

    block.appendChild(grid);
  }
}

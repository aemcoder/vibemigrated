export default async function decorate(block) {
  const rows = [...block.children];
  // Row 0 = title row, Rows 1-3 = offer cards

  // Create a single overlay panel that contains title + cards
  const overlay = document.createElement('div');
  overlay.className = 'special-offers-overlay';

  // Title row
  if (rows[0]) {
    rows[0].classList.add('special-offers-title');
    overlay.appendChild(rows[0]);
  }

  // Cards grid
  const cardsGrid = document.createElement('div');
  cardsGrid.className = 'special-offers-grid';

  rows.slice(1).forEach((row) => {
    row.classList.add('special-offers-card');
    cardsGrid.appendChild(row);
  });

  overlay.appendChild(cardsGrid);
  block.appendChild(overlay);
}

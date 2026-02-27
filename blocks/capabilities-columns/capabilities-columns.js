export default function decorate(block) {
  const rows = [...block.children];

  // First row is the intro text
  const introRow = rows.shift();
  introRow.classList.add('capabilities-columns-intro');

  // Last row is the CTA button
  const ctaRow = rows.pop();
  ctaRow.classList.add('capabilities-columns-cta');

  // Remaining rows are capability cards
  const cardsGrid = document.createElement('div');
  cardsGrid.classList.add('capabilities-columns-grid');

  rows.forEach((row) => {
    row.classList.add('capabilities-columns-card');
    const cols = [...row.children];
    if (cols[0]) cols[0].classList.add('capabilities-columns-card-image');
    if (cols[1]) cols[1].classList.add('capabilities-columns-card-label');
    cardsGrid.append(row);
  });

  // Build main layout: intro on left, cards grid on right
  const layout = document.createElement('div');
  layout.classList.add('capabilities-columns-layout');
  layout.append(introRow, cardsGrid);

  block.textContent = '';
  block.append(layout, ctaRow);
}

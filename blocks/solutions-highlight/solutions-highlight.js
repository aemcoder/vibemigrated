export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the heading
  const headingRow = rows[0];
  headingRow.classList.add('solutions-highlight-heading');

  // Last row is the CTA button
  const ctaRow = rows[rows.length - 1];
  ctaRow.classList.add('solutions-highlight-cta');

  // Middle rows are cards
  const cardRows = rows.slice(1, rows.length - 1);

  // Create card grid container
  const cardGrid = document.createElement('div');
  cardGrid.classList.add('solutions-highlight-grid');

  cardRows.forEach((row) => {
    row.classList.add('solutions-highlight-card');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('solutions-highlight-card-image');
      cols[1].classList.add('solutions-highlight-card-label');
    }
    cardGrid.appendChild(row);
  });

  // Create the top section (heading left + cards right)
  const topSection = document.createElement('div');
  topSection.classList.add('solutions-highlight-top');
  topSection.appendChild(headingRow);
  topSection.appendChild(cardGrid);

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(topSection);
  block.appendChild(ctaRow);
}

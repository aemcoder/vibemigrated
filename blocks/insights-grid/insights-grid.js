export default function decorate(block) {
  const rows = [...block.children];
  // Separate card rows from CTA row
  const cardRows = [];
  let ctaRow = null;

  rows.forEach((row) => {
    const img = row.querySelector('picture');
    if (!img) {
      // This is the CTA row (no image)
      ctaRow = row;
    } else {
      cardRows.push(row);
    }
  });

  // Create grid container
  const grid = document.createElement('div');
  grid.className = 'insights-grid-grid';

  cardRows.forEach((row, index) => {
    const card = document.createElement('div');
    card.className = 'insights-grid-card';
    if (index === 0) card.classList.add('featured');

    const cols = [...row.children];
    const imageDiv = document.createElement('div');
    imageDiv.className = 'insights-grid-card-image';
    const bodyDiv = document.createElement('div');
    bodyDiv.className = 'insights-grid-card-body';

    cols.forEach((col) => {
      if (col.querySelector('picture')) {
        imageDiv.append(...col.childNodes);
      } else {
        bodyDiv.append(...col.childNodes);
      }
    });

    card.append(imageDiv, bodyDiv);
    grid.append(card);
    row.remove();
  });

  // Handle CTA
  if (ctaRow) {
    const cta = document.createElement('div');
    cta.className = 'insights-grid-cta';
    cta.append(...ctaRow.childNodes);
    ctaRow.remove();
    block.textContent = '';
    block.append(grid, cta);
  } else {
    block.textContent = '';
    block.append(grid);
  }
}

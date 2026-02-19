export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row is the hero/intro section (2-column: text | image)
  const heroRow = rows[0];
  heroRow.classList.add('support-cards-hero');
  const heroCols = [...heroRow.children];
  if (heroCols[0]) heroCols[0].classList.add('support-cards-hero-text');
  if (heroCols[1]) heroCols[1].classList.add('support-cards-hero-image');

  // Remaining rows are individual cards — wrap them in a grid container
  const cardRows = rows.slice(1);
  if (cardRows.length > 0) {
    const grid = document.createElement('div');
    grid.classList.add('support-cards-grid');

    cardRows.forEach((row) => {
      row.classList.add('support-cards-card');
      const cols = [...row.children];
      if (cols[0]) cols[0].classList.add('support-cards-card-icon');
      if (cols[1]) cols[1].classList.add('support-cards-card-body');
      grid.appendChild(row);
    });

    block.appendChild(grid);
  }
}

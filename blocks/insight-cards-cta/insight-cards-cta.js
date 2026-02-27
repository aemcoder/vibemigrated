export default function decorate(block) {
  const rows = [...block.children];
  const cards = [];
  let ctaRow = null;

  rows.forEach((row) => {
    const cols = [...row.children];
    // CTA row: single column with a link but no picture
    const hasPicture = row.querySelector('picture');
    if (!hasPicture && cols.length === 1) {
      ctaRow = row;
    } else {
      cards.push(row);
    }
  });

  // Clear block
  block.innerHTML = '';

  // Create grid wrapper
  const grid = document.createElement('div');
  grid.classList.add('insight-cards-cta-grid');

  // Featured card (first card) — left column
  if (cards.length > 0) {
    const featured = cards[0];
    featured.classList.add('insight-card', 'insight-card-featured');
    const cols = [...featured.children];
    if (cols[0]) cols[0].classList.add('insight-card-image');
    if (cols[1]) cols[1].classList.add('insight-card-content');

    const leftCol = document.createElement('div');
    leftCol.classList.add('insight-cards-cta-left');
    leftCol.append(featured);
    grid.append(leftCol);
  }

  // Side cards (remaining cards) — right column
  if (cards.length > 1) {
    const rightCol = document.createElement('div');
    rightCol.classList.add('insight-cards-cta-right');

    cards.slice(1).forEach((card) => {
      card.classList.add('insight-card', 'insight-card-side');
      const cols = [...card.children];
      // For side cards: swap order — content first, image second (text left, image right)
      if (cols.length >= 2) {
        const imageCol = cols[0];
        const contentCol = cols[1];
        imageCol.classList.add('insight-card-image');
        contentCol.classList.add('insight-card-content');
        // Reorder: content first, then image
        card.innerHTML = '';
        card.append(contentCol, imageCol);
      }
      rightCol.append(card);
    });
    grid.append(rightCol);
  }

  block.append(grid);

  // CTA button
  if (ctaRow) {
    ctaRow.classList.add('insight-cards-cta-button');
    const link = ctaRow.querySelector('a');
    if (link) {
      link.classList.add('cta-btn');
    }
    block.append(ctaRow);
  }
}

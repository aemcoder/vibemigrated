export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.className = `cards-grid-card cards-grid-card-${index}`;
    const cols = [...card.children];

    cols.forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        col.className = 'cards-grid-card-image';
      } else {
        col.className = 'cards-grid-card-body';
      }
    });

    // For overlay-style cards (1, 3, 4, 5, 6) — make the whole card a link
    const isOverlay = [1, 3, 4, 5, 6].includes(index);
    if (isOverlay) {
      card.classList.add('cards-grid-card-overlay');
    }

    // Stats card
    if (index === 2) {
      card.classList.add('cards-grid-card-stats');
    }

    // Quote card
    if (index === 0) {
      card.classList.add('cards-grid-card-quote');
    }
  });
}

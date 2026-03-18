export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('cards-grid-card', `cards-grid-card-${index + 1}`);
    const columns = [...card.children];

    if (index === 0) {
      // Card 1: Feature quote card with image left, content right
      card.classList.add('cards-grid-feature');
      if (columns[0]) columns[0].classList.add('cards-grid-feature-image');
      if (columns[1]) columns[1].classList.add('cards-grid-feature-content');
    } else if (index === 2) {
      // Card 3: Stats card (no image, navy background)
      card.classList.add('cards-grid-stats');
      if (columns[0]) columns[0].classList.add('cards-grid-stats-content');
    } else {
      // Image overlay cards (2, 4, 5, 6, 7)
      card.classList.add('cards-grid-overlay');
      if (columns[0]) columns[0].classList.add('cards-grid-overlay-image');
      if (columns[1]) columns[1].classList.add('cards-grid-overlay-content');
    }
  });
}

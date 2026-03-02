export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, i) => {
    card.classList.add('cards-grid-card');

    // Process columns within each card
    [...card.children].forEach((col) => {
      if (col.querySelector('picture')) {
        col.classList.add('cards-grid-card-image');
      } else {
        col.classList.add('cards-grid-card-body');
      }
    });

    // Card-type specific classes
    if (i === 0) card.classList.add('cards-grid-card--quote');
    if (i === 2) card.classList.add('cards-grid-card--stats');
  });
}

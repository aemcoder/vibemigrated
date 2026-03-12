export default function decorate(block) {
  // Add wrapper for the card items
  const rows = [...block.children];
  const cardContainer = document.createElement('div');
  cardContainer.className = 'powering-innovation-card-cards';

  rows.forEach((row) => {
    const card = document.createElement('div');
    card.className = 'powering-innovation-card-item';

    const cols = [...row.children];
    cols.forEach((col, index) => {
      if (index === 0) {
        // Image column
        col.className = 'powering-innovation-card-image';
      } else {
        // Content column
        col.className = 'powering-innovation-card-content';
      }
      card.append(col);
    });

    cardContainer.append(card);
    row.remove();
  });

  block.append(cardContainer);
}

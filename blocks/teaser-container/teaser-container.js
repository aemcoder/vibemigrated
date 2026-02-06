export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // First row is the header content (title + description)
  const headerRow = rows[0];
  if (headerRow) {
    headerRow.classList.add('teaser-container-header');
  }

  // Remaining rows are cards
  const cardRows = rows.slice(1);

  if (cardRows.length > 0) {
    const cardsWrapper = document.createElement('div');
    cardsWrapper.classList.add('teaser-container-cards');

    cardRows.forEach((row) => {
      row.classList.add('teaser-container-card');

      // Find and structure the card content
      const cols = [...row.children];
      cols.forEach((col) => {
        // Check if column contains an image/icon
        if (col.querySelector('picture') || col.querySelector('img')) {
          col.classList.add('teaser-container-card-icon');
        } else {
          col.classList.add('teaser-container-card-content');

          // Find and style the link
          const link = col.querySelector('a');
          if (link) {
            link.classList.add('teaser-container-card-link');
          }
        }
      });

      cardsWrapper.append(row);
    });

    block.append(cardsWrapper);
  }
}

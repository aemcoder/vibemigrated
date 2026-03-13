export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row is the header section
  const headerRow = rows[0];
  headerRow.classList.add('offers-image-header');

  // Remaining rows are offer cards
  const cardsWrapper = document.createElement('div');
  cardsWrapper.classList.add('offers-image-cards');

  rows.slice(1).forEach((row) => {
    row.classList.add('offers-image-card');
    const cell = row.querySelector(':scope > div');
    if (cell) {
      cell.classList.add('offers-image-card-content');

      // Style the APR strong text
      const aprParagraph = cell.querySelector('p strong');
      if (aprParagraph) {
        aprParagraph.closest('p').classList.add('offers-image-apr');
      }

      // Style lists as feature lists
      const list = cell.querySelector('ul');
      if (list) {
        list.classList.add('offers-image-features');
      }

      // Style button links
      const buttonWrapper = cell.querySelector('p > a');
      if (buttonWrapper) {
        buttonWrapper.classList.add('offers-image-cta');
        buttonWrapper.closest('p').classList.add('offers-image-cta-wrapper');
      }
    }
    cardsWrapper.append(row);
  });

  block.append(cardsWrapper);
}

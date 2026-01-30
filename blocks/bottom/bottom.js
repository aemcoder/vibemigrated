export default function decorate(block) {
  // Process rows into cards
  const cards = [...block.children].map((row) => {
    const card = document.createElement('div');
    card.className = 'bottom-card';

    // Get all cell content
    const cells = [...row.children];

    // Determine card type based on content
    const hasBlockquote = row.querySelector('blockquote') || row.textContent.includes('"');
    const hasLargeNumber = row.querySelector('strong') && /^\d+$/.test(row.querySelector('strong')?.textContent?.trim());
    const hasImage = row.querySelector('picture, img');
    const hasHeading = row.querySelector('h2, h3');

    // Assign card variant class
    if (hasBlockquote || row.classList.contains('quote')) {
      card.classList.add('bottom-card-quote');
    } else if (hasLargeNumber || row.classList.contains('stats')) {
      card.classList.add('bottom-card-stats');
    } else if (hasImage && hasHeading) {
      card.classList.add('bottom-card-banner');
    } else if (hasImage) {
      card.classList.add('bottom-card-image');
    } else {
      card.classList.add('bottom-card-content');
    }

    // Move content
    cells.forEach((cell) => {
      if (cell.querySelector('picture, img')) {
        cell.className = 'bottom-card-media';
      } else {
        cell.className = 'bottom-card-body';
      }
      card.append(cell);
    });

    return card;
  });

  // Create grid container
  const grid = document.createElement('div');
  grid.className = 'bottom-grid';
  cards.forEach((card) => grid.append(card));

  block.replaceChildren(grid);
}

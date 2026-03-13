export default async function decorate(block) {
  const rows = [...block.children];

  // First row is the heading/subtitle row - leave it as is
  const headerRow = rows[0];

  // Remaining rows are card rows (each has image cell + text/link cell)
  const cardRows = rows.slice(1);

  // Create a grid container for the cards
  const grid = document.createElement('div');
  grid.classList.add('existing-account-grid');

  cardRows.forEach((row) => {
    const cells = [...row.children];
    const card = document.createElement('div');
    card.classList.add('existing-account-card');

    // Cell 0: image
    const imgCell = cells[0];
    const img = imgCell.querySelector('img');
    if (img) {
      card.appendChild(img);
    }

    // Cell 1: link text
    const textCell = cells[1];
    const link = textCell.querySelector('a');
    if (link) {
      // Create overlay link for the whole card
      const overlayLink = document.createElement('a');
      overlayLink.href = link.href;
      overlayLink.title = link.title || link.textContent.trim();
      overlayLink.setAttribute('aria-label', link.title || link.textContent.trim());
      overlayLink.target = '_blank';
      overlayLink.rel = 'noopener';
      overlayLink.textContent = link.textContent.trim();
      card.appendChild(overlayLink);
    }

    grid.appendChild(card);

    // Remove the original row
    row.remove();
  });

  // Add the grid after the header row
  block.appendChild(grid);
}

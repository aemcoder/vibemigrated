export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cells = [...row.children];
    const isImageCell = (cell) => {
      const pic = cell.querySelector('picture');
      const hasOnlyImage = pic && cell.textContent.trim() === '';
      return hasOnlyImage;
    };

    // Determine card type based on content
    const firstCell = cells[0];
    const secondCell = cells[1];

    if (!firstCell) return;

    // Check for stat card (has .stat-number class or strong with large number)
    const statNumber = firstCell.querySelector('.stat-number') || firstCell.querySelector('strong');
    if (statNumber && /^\d+$/.test(statNumber.textContent.trim())) {
      row.classList.add('cards-grid-stat');
      return;
    }

    // Check for quote card (has blockquote or .quote marker)
    const blockquote = firstCell.querySelector('blockquote');
    if (blockquote || row.classList.contains('quote')) {
      row.classList.add('cards-grid-quote');
      return;
    }

    // Check if first cell is image-only
    if (isImageCell(firstCell)) {
      row.classList.add('cards-grid-image-card');
      // Wrap image for overlay text
      if (secondCell) {
        secondCell.classList.add('cards-grid-overlay');
      }
    } else if (firstCell.querySelector('picture') && firstCell.querySelector('h2, h3, p, a')) {
      // Mixed content: image + text in same cell = banner style
      row.classList.add('cards-grid-banner');
    } else {
      row.classList.add('cards-grid-content-card');
    }
  });
}

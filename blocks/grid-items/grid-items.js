export default function decorate(block) {
  // Get all direct children (rows)
  const rows = [...block.children];

  rows.forEach((row, rowIndex) => {
    // Determine row type based on content
    const cells = [...row.children];

    // Handle HR dividers
    if (row.querySelector('hr')) {
      row.classList.add('grid-item', 'grid-item-divider');
      return;
    }

    if (cells.length === 0) return;

    // Check for specific content patterns
    const hasBlockquote = row.querySelector('blockquote');
    const hasImage = row.querySelector('img, picture');
    const hasH2 = row.querySelector('h2');
    const hasH3 = row.querySelector('h3');
    const links = row.querySelectorAll('a');
    const strongWithNumber = row.querySelector('strong');
    const isStatBlock = strongWithNumber && /^\d+$/.test(strongWithNumber.textContent.trim());

    // Assign item type class based on content
    if (hasBlockquote) {
      row.classList.add('grid-item', 'grid-item-quote');
    } else if (isStatBlock) {
      row.classList.add('grid-item', 'grid-item-stat');
      strongWithNumber.classList.add('stat-number');
    } else if (hasImage && hasH2) {
      // Featured link panel with title - large card spanning 2 cols
      row.classList.add('grid-item', 'grid-item-link');
    } else if (hasImage && hasH3) {
      // Card with title heading
      row.classList.add('grid-item', 'grid-item-card');
    } else if (hasImage && links.length > 0) {
      // Standard image card with CTA
      row.classList.add('grid-item', 'grid-item-card');
    } else if (hasImage) {
      row.classList.add('grid-item', 'grid-item-image');
    } else {
      row.classList.add('grid-item', 'grid-item-card');
    }

    // Process cells
    cells.forEach((cell, index) => {
      if (index === 0 && cell.querySelector('picture, img')) {
        cell.classList.add('grid-item-image-wrapper');
      } else if (cell.querySelector('picture, img')) {
        cell.classList.add('grid-item-image-wrapper');
      } else {
        cell.classList.add('grid-item-content');
      }
    });

    // Style links as buttons (skip links in headings)
    links.forEach((link) => {
      if (link.closest('h2, h3, h4')) return;
      const text = link.textContent.trim();
      if (text && !link.querySelector('img')) {
        link.classList.add('grid-item-cta');
      }
    });
  });
}

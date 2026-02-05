export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  // Process each row to identify content type and add appropriate classes
  rows.forEach((row, index) => {
    const cells = [...row.children];

    // Determine row type based on content
    if (cells.length >= 2) {
      const firstCell = cells[0];
      const secondCell = cells[1];

      // Check for quote cell
      if (firstCell.querySelector('blockquote') || firstCell.textContent.includes('quote')) {
        row.classList.add('home-grid-quote');
        firstCell.classList.add('home-grid-quote-content');
        if (secondCell) {
          secondCell.classList.add('home-grid-quote-image');
        }
      }
      // Check for stats cell
      else if (firstCell.querySelector('.stat-number') || firstCell.querySelector('strong')?.textContent.match(/^\d+$/)) {
        row.classList.add('home-grid-stats-row');
        firstCell.classList.add('home-grid-stat');
      }
      // Default to card layout
      else {
        row.classList.add('home-grid-cards');
        cells.forEach((cell) => {
          cell.classList.add('home-grid-card');
          // Check if cell has image
          const img = cell.querySelector('picture, img');
          if (img) {
            cell.classList.add('home-grid-card-image');
          }
        });
      }
    }
  });

  // Process images for proper display
  block.querySelectorAll('img').forEach((img) => {
    img.setAttribute('loading', 'lazy');
    // Ensure images are wrapped in picture elements
    if (!img.closest('picture')) {
      const picture = document.createElement('picture');
      img.parentNode.insertBefore(picture, img);
      picture.appendChild(img);
    }
  });

  // Process links to add button styling
  block.querySelectorAll('a').forEach((link) => {
    // Identify button types based on context
    const text = link.textContent.toLowerCase();
    if (text.includes('view') || text.includes('explore') || text.includes('learn') || text.includes('discover')) {
      if (link.closest('.home-grid-stat') || link.closest('.home-grid-quote-content')) {
        link.classList.add('home-grid-button');
      } else {
        link.classList.add('home-grid-link');
      }
    }
  });
}

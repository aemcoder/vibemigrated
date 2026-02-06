export default function decorate(block) {
  const rows = [...block.children];

  // Create grid container
  block.classList.add('grid-container');

  rows.forEach((row, index) => {
    const cols = [...row.children];

    // Add cell class based on position
    row.classList.add('grid-cell', `cell-${index}`);

    // Process each column
    cols.forEach((col) => {
      // Handle picture elements
      const picture = col.querySelector('picture');
      if (picture) {
        col.classList.add('has-image');
        const img = picture.querySelector('img');
        if (img) {
          img.setAttribute('loading', 'lazy');
        }
      }

      // Handle headings
      const heading = col.querySelector('h2, h3');
      if (heading) {
        col.classList.add('has-heading');
      }

      // Handle blockquotes
      const blockquote = col.querySelector('blockquote');
      if (blockquote) {
        col.classList.add('has-quote');
      }

      // Handle stats (em elements for large numbers)
      const stat = col.querySelector('em');
      if (stat) {
        col.classList.add('has-stat');
        const statValue = stat.textContent;
        stat.classList.add('stat-value');
      }

      // Handle links/buttons
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        if (link.closest('p')) {
          link.closest('p').classList.add('button-container');
        }
        // Check if it's a primary CTA
        if (link.textContent.toLowerCase().includes('view') ||
            link.textContent.toLowerCase().includes('explore') ||
            link.textContent.toLowerCase().includes('discover')) {
          link.classList.add('cta-button');
        }
      });
    });
  });
}

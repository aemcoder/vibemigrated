export default function decorate(block) {
  const rows = [...block.children];

  // Process each row based on its content type
  rows.forEach((row, index) => {
    const cells = [...row.children];

    // Determine the type of content and add appropriate classes
    const hasBlockquote = row.querySelector('blockquote') || row.textContent.includes('quote');
    const hasStats = row.textContent.match(/\d{2,}/);
    const hasImage = row.querySelector('picture, img');
    const hasHeading = row.querySelector('h1, h2, h3, h4');
    const links = row.querySelectorAll('a');

    // Add row type class based on content
    if (hasBlockquote || row.classList.contains('quote')) {
      row.classList.add('home-page-grid-quote');
    } else if (hasStats && !hasImage) {
      row.classList.add('home-page-grid-stats');
    } else if (hasImage && hasHeading) {
      row.classList.add('home-page-grid-card');
    } else if (hasHeading && links.length > 0) {
      row.classList.add('home-page-grid-action');
    } else {
      row.classList.add('home-page-grid-item');
    }

    // Process cells
    cells.forEach((cell) => {
      // Process images
      const pictures = cell.querySelectorAll('picture');
      pictures.forEach((pic) => {
        pic.classList.add('home-page-grid-image');
      });

      // Process headings
      const headings = cell.querySelectorAll('h1, h2, h3, h4');
      headings.forEach((heading) => {
        heading.classList.add('home-page-grid-title');
      });

      // Process links/CTAs
      const cellLinks = cell.querySelectorAll('a');
      cellLinks.forEach((link) => {
        const text = link.textContent.toLowerCase();
        if (text.includes('view') || text.includes('learn') || text.includes('explore')) {
          link.classList.add('home-page-grid-cta');
        }
      });

      // Process blockquotes
      const quotes = cell.querySelectorAll('blockquote');
      quotes.forEach((quote) => {
        quote.classList.add('home-page-grid-blockquote');
      });

      // Process stat numbers
      const strongElements = cell.querySelectorAll('strong, em');
      strongElements.forEach((el) => {
        if (el.textContent.match(/^\d+$/)) {
          el.classList.add('home-page-grid-stat-number');
        }
      });
    });
  });
}

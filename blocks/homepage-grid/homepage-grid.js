export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('homepage-grid-item', `homepage-grid-item-${index + 1}`);

    const cols = [...row.children];

    // Detect content type and apply appropriate classes
    cols.forEach((col, colIndex) => {
      col.classList.add('homepage-grid-cell');

      // Check for blockquote (quote card)
      const blockquote = col.querySelector('blockquote');
      if (blockquote) {
        row.classList.add('homepage-grid-quote');
        const cite = blockquote.querySelector('cite');
        if (cite) {
          cite.classList.add('homepage-grid-cite');
        }
      }

      // Check for stat number
      const statNumber = col.querySelector('strong');
      const hasStatKeyword = col.textContent.includes('We have') || col.textContent.match(/\d{2,}/);
      if (statNumber && hasStatKeyword) {
        row.classList.add('homepage-grid-stat');
        statNumber.classList.add('homepage-grid-stat-number');
      }

      // Check for images
      const picture = col.querySelector('picture');
      if (picture) {
        col.classList.add('homepage-grid-image-cell');
        const img = picture.querySelector('img');
        if (img) {
          img.classList.add('homepage-grid-img');
        }
      }

      // Check for headings (overlay titles)
      const heading = col.querySelector('h2, h3');
      if (heading) {
        heading.classList.add('homepage-grid-title');
      }

      // Check for links/CTAs
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        if (link.closest('p') || link.parentElement === col) {
          link.classList.add('homepage-grid-cta');
        }
      });
    });
  });
}

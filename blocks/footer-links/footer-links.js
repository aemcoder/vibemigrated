/**
 * Footer Links Block
 * Displays organized footer navigation links in multiple columns with optional logo and social icons
 */
export default function decorate(block) {
  const rows = [...block.children];

  // Process rows to identify sections
  rows.forEach((row) => {
    const cols = [...row.children];

    // First column might be logo
    if (cols.length > 0) {
      const firstCol = cols[0];
      const img = firstCol.querySelector('img');
      if (img && cols.length === 1) {
        row.classList.add('footer-links-logo-row');
        firstCol.classList.add('footer-links-logo');
      }
    }

    // Process link columns
    cols.forEach((col, index) => {
      col.classList.add('footer-links-column');

      // Check for headings
      const heading = col.querySelector('h2, h3, h4, h5, h6, strong, b');
      if (heading) {
        heading.classList.add('footer-links-heading');
      }

      // Process link lists
      const lists = col.querySelectorAll('ul, ol');
      lists.forEach((list) => {
        list.classList.add('footer-links-list');
      });

      // Process standalone links (paragraphs with links)
      const paragraphs = col.querySelectorAll('p');
      paragraphs.forEach((p) => {
        const link = p.querySelector('a');
        if (link && p.textContent.trim() === link.textContent.trim()) {
          p.classList.add('footer-links-item');
        }
      });

      // Check for social icons (images that are links)
      const socialLinks = col.querySelectorAll('a > picture, a > img');
      if (socialLinks.length > 0) {
        col.classList.add('footer-links-social');
      }
    });
  });

  // Add wrapper class for styling
  block.classList.add('footer-links-initialized');
}

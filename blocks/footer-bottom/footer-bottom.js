/**
 * Footer Bottom Block
 * Displays country selector, legal links, and copyright
 */
export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // First row: Country selector (optional)
  // Second row: Legal links
  // Third row: Copyright

  rows.forEach((row, index) => {
    const cells = [...row.children];

    if (index === 0 && cells.length > 0) {
      // Country selector row
      row.classList.add('footer-bottom-country');

      // Check if there's an image (flag icon)
      const img = row.querySelector('img');
      if (img) {
        img.classList.add('footer-bottom-flag');
      }

      // Add chevron icon for dropdown
      const chevron = document.createElement('span');
      chevron.classList.add('footer-bottom-chevron');
      row.appendChild(chevron);
    } else if (index === 1) {
      // Legal links row
      row.classList.add('footer-bottom-links');

      // Style all links
      const links = row.querySelectorAll('a');
      links.forEach((link) => {
        link.classList.add('footer-bottom-link');
      });
    } else if (index === 2) {
      // Copyright row
      row.classList.add('footer-bottom-copyright');
    }
  });
}

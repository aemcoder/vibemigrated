export default function decorate(block) {
  const rows = [...block.children];

  if (rows.length > 0) {
    // First row is the featured (large) card
    rows[0].classList.add('featured-card');

    // Remaining rows (except last) are small cards
    for (let i = 1; i < rows.length; i += 1) {
      const row = rows[i];
      // Check if row contains only a link (CTA button row)
      const links = row.querySelectorAll('a');
      const hasImage = row.querySelector('img');
      const hasHeading = row.querySelector('h5');
      if (!hasImage && !hasHeading && links.length > 0) {
        row.classList.add('cta-row');
        links.forEach((link) => {
          link.classList.add('cta-button');
        });
      } else {
        row.classList.add('small-card');
      }
    }
  }

  // Lazy load images
  block.querySelectorAll('img').forEach((img) => {
    img.loading = 'lazy';
  });
}

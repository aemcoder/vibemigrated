export default function decorate(block) {
  // The block has a single row with 4 columns:
  // Column 1: Logo + social icons
  // Columns 2-4: Link lists with headings (Trends, Inspire, Explore)

  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
  }

  const columns = row ? row.querySelectorAll(':scope > div') : [];
  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('footer-links-brand');

      // Style the social icons list
      const ul = col.querySelector('ul');
      if (ul) {
        ul.classList.add('footer-links-social');
      }
    } else {
      col.classList.add('footer-links-nav');
    }
  });
}

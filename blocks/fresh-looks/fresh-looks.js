export default function decorate(block) {
  // Get all rows
  const rows = [...block.children];

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length === 2) {
      // First column is the image (background)
      cols[0].classList.add('fresh-looks-image');
      // Second column is the text overlay
      cols[1].classList.add('fresh-looks-content');

      // Wrap button links
      const links = cols[1].querySelectorAll('a');
      links.forEach((link) => {
        const p = link.closest('p');
        if (p) {
          p.classList.add('button-wrapper');
          link.classList.add('button');
        }
      });
    }
  });
}

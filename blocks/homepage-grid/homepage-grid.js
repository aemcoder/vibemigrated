export default async function decorate(block) {
  const rows = [...block.children];

  // Row types: quote-card, image-card, stat-card, image-card, image-card, image-card-large, image-card
  const types = ['quote-card', 'image-card', 'stat-card', 'image-card', 'image-card', 'image-card', 'image-card'];

  rows.forEach((row, i) => {
    const type = types[i] || 'image-card';
    row.classList.add(`homepage-grid-row`, `homepage-grid-${type}`);

    const cells = [...row.children];

    if (type === 'quote-card') {
      // Cell 0 = image, Cell 1 = quote content
      if (cells[0]) cells[0].classList.add('homepage-grid-card-image');
      if (cells[1]) cells[1].classList.add('homepage-grid-card-content');
    } else if (type === 'stat-card') {
      // Single cell with stat content
      if (cells[0]) cells[0].classList.add('homepage-grid-stat-content');
      // Find the stat number (second <p> with "197")
      const paras = cells[0]?.querySelectorAll('p');
      if (paras && paras.length >= 2) {
        paras[1].classList.add('homepage-grid-stat-number');
      }
    } else {
      // Image cards: Cell 0 = image, Cell 1 = text overlay
      if (cells[0]) cells[0].classList.add('homepage-grid-card-image');
      if (cells[1]) cells[1].classList.add('homepage-grid-card-overlay');
    }
  });

  // Insert a divider after the 5th row (index 4)
  const divider = document.createElement('div');
  divider.classList.add('homepage-grid-divider');
  if (rows[5]) {
    block.insertBefore(divider, rows[5]);
  }
}

export default function decorate(block) {
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('cards-grid-card');

    const columns = [...card.children];
    // First column: image
    if (columns[0]) {
      columns[0].classList.add('cards-grid-card-image');
      const img = columns[0].querySelector('img');
      if (img) {
        img.loading = 'eager';
      }
    }
    // Second column: body/content
    if (columns[1]) {
      columns[1].classList.add('cards-grid-card-body');
    }
  });
}

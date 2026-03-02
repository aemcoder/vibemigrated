export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('cards-grid-card', `cards-grid-card-${index + 1}`);

    const cols = [...card.children];
    cols.forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        col.classList.add('cards-grid-card-image');
      } else {
        col.classList.add('cards-grid-card-body');
      }
    });
  });
}

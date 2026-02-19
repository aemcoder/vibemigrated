export default function decorate(block) {
  /* Convert each row into a card */
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('image-cards-card');
    const cols = [...card.children];
    if (cols[0]) cols[0].classList.add('image-cards-card-image');
    if (cols[1]) cols[1].classList.add('image-cards-card-body');
  });
}

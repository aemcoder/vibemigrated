export default function decorate(block) {
  /* convert each row into a card */
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('competition-card');
    const cols = [...card.children];
    if (cols[0]) cols[0].classList.add('competition-card-image');
    if (cols[1]) cols[1].classList.add('competition-card-body');
  });
}

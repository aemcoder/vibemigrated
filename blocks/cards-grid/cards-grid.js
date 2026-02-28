export default function decorate(block) {
  const cards = [...block.children];
  cards.forEach((card, index) => {
    card.classList.add(`card-${index + 1}`);
    const cols = [...card.children];
    if (cols[0]) cols[0].classList.add('card-image');
    if (cols[1]) cols[1].classList.add('card-body');
  });
}

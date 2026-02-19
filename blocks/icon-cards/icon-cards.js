export default function decorate(block) {
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('icon-card');
    const cols = [...card.children];
    if (cols.length >= 2) {
      cols[0].classList.add('icon-card-icon');
      cols[1].classList.add('icon-card-content');
    }
  });
}

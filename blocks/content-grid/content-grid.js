export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card) => {
    card.classList.add('content-grid-card');
    const cols = [...card.children];

    // Check if first column has a picture element (image card)
    const picture = cols[0]?.querySelector('picture');

    if (picture && cols.length > 1) {
      // Image + content card
      cols[0].classList.add('content-grid-card-image');
      cols[1].classList.add('content-grid-card-body');
    } else if (picture && cols.length === 1) {
      // Image-only card (shouldn't happen but handle gracefully)
      cols[0].classList.add('content-grid-card-image');
    } else {
      // Text-only card (stats card)
      card.classList.add('content-grid-card--no-image');
      cols[0].classList.add('content-grid-card-body');
    }
  });
}

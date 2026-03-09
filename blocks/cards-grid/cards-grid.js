export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('cards-grid-card');
    card.classList.add(`cards-grid-card-${index + 1}`);

    const cols = [...card.children];
    if (cols.length >= 2) {
      cols[0].classList.add('cards-grid-card-image');
      cols[1].classList.add('cards-grid-card-body');
    } else if (cols.length === 1) {
      cols[0].classList.add('cards-grid-card-body');
    }

    const img = card.querySelector('img');
    const blockquote = card.querySelector('blockquote');
    const h2 = card.querySelector('h2');

    // Quote/feature card (card 1)
    if (blockquote) {
      card.classList.add('cards-grid-quote');
    }

    // Stats card (no image)
    if (!img) {
      card.classList.add('cards-grid-stats');
    }

    // Image overlay cards
    if (img && !blockquote) {
      card.classList.add('cards-grid-image-card');
      // Move image to background via CSS; wrap body for overlay positioning
      const imgWrapper = card.querySelector('.cards-grid-card-image');
      if (imgWrapper) {
        imgWrapper.setAttribute('aria-hidden', 'true');
      }
    }
  });
}

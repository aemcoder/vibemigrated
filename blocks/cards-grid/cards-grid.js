export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    const cols = [...card.children];
    const firstCol = cols[0];
    const secondCol = cols[1];
    const img = firstCol?.querySelector('img');

    // Card 1 (index 0): Quote card — keep image as column, text beside it
    if (index === 0 && img) {
      card.classList.add('quote-card');
      firstCol.classList.add('card-image');
      if (secondCol) secondCol.classList.add('card-content');
      return;
    }

    // Stat card: no image, has <strong> with a number
    const strongEl = firstCol?.querySelector('strong');
    if (!img && strongEl && /^\d+$/.test(strongEl.textContent.trim())) {
      card.classList.add('stat-card');
      firstCol.classList.add('card-content');
      if (secondCol) secondCol.classList.add('card-content');
      return;
    }

    // Image overlay cards: set bg image, remove image column
    if (img) {
      card.style.backgroundImage = `url(${img.src})`;
      card.classList.add('image-card');
      firstCol.remove();
      const remaining = card.querySelector(':scope > div');
      if (remaining) remaining.classList.add('card-content');
    }
  });
}

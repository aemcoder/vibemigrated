export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('grid-card', `grid-card-${index}`);

    const columns = [...card.children];
    const imageCol = columns[0];
    const contentCol = columns[1] || columns[0];

    if (imageCol) imageCol.classList.add('grid-card-image');
    if (contentCol && contentCol !== imageCol) contentCol.classList.add('grid-card-content');

    // Card 0 (CEO Quote): keep image visible in side-by-side layout
    if (index === 0) {
      card.classList.add('grid-card-quote');
      return;
    }

    // Card 2 (Stats): solid background, no image
    if (index === 2) {
      card.classList.add('grid-card-stats');
      if (imageCol) imageCol.classList.add('grid-card-content');
      return;
    }

    // All other cards: use image as background
    const img = imageCol?.querySelector('img');
    if (img) {
      card.style.backgroundImage = `url(${img.src})`;
      card.classList.add('grid-card-bg');
      imageCol.remove();
    }
  });
}

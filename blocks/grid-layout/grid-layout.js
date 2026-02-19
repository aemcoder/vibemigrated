export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('grid-layout-card');
    card.classList.add(`grid-layout-card-${index + 1}`);

    const cols = [...card.children];
    if (cols.length >= 2) {
      cols[0].classList.add('grid-layout-card-image');
      cols[1].classList.add('grid-layout-card-content');
    }

    const img = card.querySelector('img');

    // For all cards except the first (CEO quote), use image as background
    if (index !== 0 && img) {
      const src = img.src || img.getAttribute('src');
      if (src) {
        card.style.backgroundImage = `url(${src})`;
      }
      // Remove the image container div
      const imgCol = cols[0];
      if (imgCol) {
        imgCol.remove();
      }
    }

    // Card 1 (CEO quote): also use image as background
    if (index === 0 && img) {
      const src = img.src || img.getAttribute('src');
      if (src) {
        card.style.backgroundImage = `url(${src})`;
      }
      const imgCol = cols[0];
      if (imgCol) {
        imgCol.remove();
      }
    }

    // Card 3 (pipeline stats - index 2): add stats class
    if (index === 2) {
      card.classList.add('grid-layout-card-stats');
    }
  });
}

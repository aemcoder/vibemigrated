export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('cards-grid-card');

    const cols = [...card.children];
    const imageCol = cols[0];
    const contentCol = cols[1] || cols[0];

    const pic = imageCol ? imageCol.querySelector('picture') : null;
    const img = pic ? pic.querySelector('img') : null;

    if (img && img.src) {
      card.style.backgroundImage = `url(${img.currentSrc || img.src})`;
      card.classList.add('has-image');
      if (cols.length > 1) {
        imageCol.remove();
      } else if (pic) {
        pic.remove();
      }
    }

    // Card 1 (investor) - special split layout with image on left
    if (index === 0 && img) {
      card.classList.add('card-investor');
      card.style.backgroundImage = '';
      const imgWrapper = document.createElement('div');
      imgWrapper.classList.add('card-investor-image');
      imgWrapper.style.backgroundImage = `url(${img.currentSrc || img.src})`;
      card.prepend(imgWrapper);
    }

    // Card 3 (stats/pipeline) - navy solid background, no image
    if (index === 2) {
      card.classList.add('card-stats');
    }

    // Card 6 (sustainability) - wide card
    if (index === 5) {
      card.classList.add('card-wide');
    }

    // Content wrapper
    if (contentCol) {
      contentCol.classList.add('cards-grid-card-body');
    }
  });
}

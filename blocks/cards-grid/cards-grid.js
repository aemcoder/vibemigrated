export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card) => {
    card.classList.add('card');
    const cols = [...card.children];
    const imageCol = cols[0];
    const contentCol = cols[1] || cols[0];

    const img = imageCol ? imageCol.querySelector('img') : null;

    // Stats card: no image, heading is a pure number
    const h2 = contentCol.querySelector('h2');
    if (!img && h2 && /^\d+$/.test(h2.textContent.trim())) {
      card.classList.add('card-stats');
      if (imageCol && imageCol !== contentCol) imageCol.remove();
      contentCol.classList.add('card-content');
      return;
    }

    // Quote card: has <em> text (italic quote) and an image
    const emText = contentCol.querySelector('em');
    if (emText && img) {
      card.classList.add('card-quote');
      imageCol.classList.add('card-image');
      contentCol.classList.add('card-content');
      return;
    }

    // All other cards with images: overlay style
    if (img) {
      card.classList.add('card-overlay');
      card.style.backgroundImage = `url(${img.src})`;
      card.style.backgroundSize = 'cover';
      card.style.backgroundPosition = 'center';
      imageCol.remove();
      contentCol.classList.add('card-content');
    }
  });
}

export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    card.classList.add('grid-card');
    card.classList.add(`grid-card-${index + 1}`);

    const cols = [...card.children];
    const picture = card.querySelector('picture');
    const img = picture ? picture.querySelector('img') : null;

    if (img) {
      // Use image as background
      const imgSrc = img.src;
      card.style.backgroundImage = `url(${imgSrc})`;
      card.style.backgroundSize = 'cover';
      card.style.backgroundPosition = 'center';

      // Remove the image column (first column with the picture)
      const imgCol = picture.closest('div');
      if (imgCol && imgCol.parentElement === card) {
        imgCol.remove();
      }
    }

    // Style remaining content column
    const contentCol = card.querySelector(':scope > div');
    if (contentCol) {
      contentCol.classList.add('grid-card-content');
    }

    // Card 1: Quote card - wrap the em text in a blockquote-like structure
    if (index === 0) {
      card.classList.add('grid-card-quote');
      const emEl = card.querySelector('em');
      if (emEl) {
        emEl.parentElement.classList.add('grid-quote-text');
      }
      // Style the cite line
      const paragraphs = card.querySelectorAll('.grid-card-content > p');
      if (paragraphs.length >= 2) {
        paragraphs[1].classList.add('grid-quote-cite');
      }
    }

    // Card 3: Stats card (no image, navy background)
    if (index === 2) {
      card.classList.add('grid-card-stats');
      const h2 = card.querySelector('h2');
      if (h2) {
        h2.classList.add('grid-stat-number');
      }
    }

    // Cards with bottom overlay links (2, 4, 5, 7)
    if ([1, 3].includes(index)) {
      card.classList.add('grid-card-overlay');
    }

    // Cards with title overlay + bottom link (5, 7)
    if ([4, 6].includes(index)) {
      card.classList.add('grid-card-titled');
    }

    // Card 6: Wide sustainability banner
    if (index === 5) {
      card.classList.add('grid-card-banner');
    }
  });
}

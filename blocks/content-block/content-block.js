export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card, index) => {
    const cardNum = index + 1;
    card.classList.add('content-card', `card-${cardNum}`);

    const cols = [...card.children];
    const imageCol = cols[0];
    const textCol = cols[1];

    // Extract image and set as background
    const img = imageCol ? imageCol.querySelector('img') : null;
    if (img) {
      card.style.backgroundImage = `url('${img.src}')`;
      card.classList.add('has-bg');
      imageCol.remove();
    } else {
      imageCol.remove();
    }

    // Style the text column as body
    if (textCol) {
      textCol.classList.add('card-body');
    }

    // Card 1 (CEO): special quote treatment
    if (cardNum === 1) {
      card.classList.add('card-quote');
      const cite = textCol ? textCol.querySelector('em') : null;
      if (cite) {
        const citeWrapper = document.createElement('cite');
        citeWrapper.textContent = cite.textContent;
        cite.parentElement.replaceWith(citeWrapper);
      }
    }

    // Card 3 (Stats): special number treatment
    if (cardNum === 3) {
      card.classList.add('card-stats');
    }

    // Cards with image overlay text at bottom
    if ([4, 5, 7].includes(cardNum)) {
      card.classList.add('card-overlay-bottom');
    }

    // Card 6 (Sustainability): overlay text on left
    if (cardNum === 6) {
      card.classList.add('card-overlay-left');
    }

    // Card 2 (Presentations): overlay with centered text
    if (cardNum === 2) {
      card.classList.add('card-overlay-center');
    }
  });
}

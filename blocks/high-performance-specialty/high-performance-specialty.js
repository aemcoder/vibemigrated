export default function decorate(block) {
  // Get the single row with two columns: heading (left) and cards (right)
  const row = block.children[0];
  if (!row) return;

  const headingCol = row.children[0];
  const cardsCol = row.children[1];

  if (headingCol) {
    headingCol.classList.add('hps-heading');
  }

  if (cardsCol) {
    cardsCol.classList.add('hps-cards');

    // Process each card link (paragraph with anchor containing picture + text)
    const cardLinks = cardsCol.querySelectorAll('p');
    cardLinks.forEach((p) => {
      const a = p.querySelector('a');
      if (!a) return;

      const picture = a.querySelector('picture');
      const text = a.textContent.trim();

      // Create card structure
      const card = document.createElement('div');
      card.classList.add('hps-card');

      const cardImage = document.createElement('div');
      cardImage.classList.add('hps-card-image');
      if (picture) {
        cardImage.append(picture);
      }

      const cardLabel = document.createElement('div');
      cardLabel.classList.add('hps-card-label');

      const link = document.createElement('a');
      link.href = a.href;
      link.textContent = text;

      // Add chevron arrow
      const arrow = document.createElement('span');
      arrow.classList.add('hps-arrow');
      arrow.textContent = '\u203A';
      link.append(arrow);

      cardLabel.append(link);
      card.append(cardImage, cardLabel);

      p.replaceWith(card);
    });
  }
}

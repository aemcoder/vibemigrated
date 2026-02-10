/**
 * Next-gen Networking Image Block
 * Displays a heading section with industry-focused info cards in a staggered grid layout.
 */
export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Clear the block for restructuring
  block.innerHTML = '';

  // Create container structure
  const container = document.createElement('div');
  container.className = 'next-gen-networking-image-container';

  // First row is the intro section (heading + subtitle)
  if (rows[0]) {
    const introSection = document.createElement('div');
    introSection.className = 'intro-section';

    const introContent = rows[0].querySelector('div');
    if (introContent) {
      // Move heading and paragraph to intro section
      const heading = introContent.querySelector('h1, h2, h3');
      const paragraph = introContent.querySelector('p');

      if (heading) {
        heading.className = 'intro-heading';
        introSection.appendChild(heading);
      }
      if (paragraph) {
        paragraph.className = 'intro-subtitle';
        introSection.appendChild(paragraph);
      }
    }
    container.appendChild(introSection);
  }

  // Create cards grid section
  const cardsSection = document.createElement('div');
  cardsSection.className = 'cards-section';

  // Remaining rows are industry cards
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const card = document.createElement('div');
    card.className = 'industry-card';

    const cardContent = row.querySelector('div');
    if (cardContent) {
      // Get card elements
      const heading = cardContent.querySelector('h2, h3, h4');
      const paragraphs = cardContent.querySelectorAll('p');
      const link = cardContent.querySelector('a');

      if (heading) {
        const cardHeading = document.createElement('h3');
        cardHeading.className = 'card-heading';
        cardHeading.textContent = heading.textContent;
        card.appendChild(cardHeading);
      }

      // Add description paragraphs (not the link paragraph)
      paragraphs.forEach((p) => {
        if (!p.querySelector('a')) {
          const cardDesc = document.createElement('p');
          cardDesc.className = 'card-description';
          cardDesc.textContent = p.textContent;
          card.appendChild(cardDesc);
        }
      });

      // Add arrow link button
      if (link) {
        const arrowLink = document.createElement('a');
        arrowLink.href = link.href;
        arrowLink.className = 'card-arrow-link';
        arrowLink.setAttribute('aria-label', `Learn more about ${heading ? heading.textContent : 'this topic'}`);
        arrowLink.innerHTML = '<span class="arrow-icon">&rarr;</span>';
        card.appendChild(arrowLink);
      }
    }

    cardsSection.appendChild(card);
  }

  container.appendChild(cardsSection);
  block.appendChild(container);
}

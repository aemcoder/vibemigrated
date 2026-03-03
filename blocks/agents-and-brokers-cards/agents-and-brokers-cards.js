export default function decorate(block) {
  // Each direct child div is a card row with two columns: [image | text]
  const cards = [...block.children];

  cards.forEach((card) => {
    card.classList.add('agents-and-brokers-card');

    const cols = [...card.children];
    if (cols.length >= 2) {
      // First column: image/icon
      cols[0].classList.add('agents-and-brokers-card-icon');
      // Second column: text content
      cols[1].classList.add('agents-and-brokers-card-body');
    }

    // Add arrow indicator after heading link
    const link = card.querySelector('h3 a');
    if (link) {
      const arrow = document.createElement('span');
      arrow.classList.add('agents-and-brokers-card-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '\u203A';
      link.appendChild(arrow);
    }
  });
}

export default function decorate(block) {
  const cards = [...block.children];

  // Create main wrapper with two-column layout
  const wrapper = document.createElement('div');
  wrapper.className = 'insights-cards-layout';

  // First card is the featured card (large image on top, text below)
  if (cards.length > 0) {
    const featured = cards[0];
    featured.className = 'insights-card insights-card-featured';
    // Structure: div>div(image), div(text)
    const cols = [...featured.children];
    if (cols.length >= 2) {
      cols[0].className = 'insights-card-image';
      cols[1].className = 'insights-card-body';
    }
    wrapper.appendChild(featured);
  }

  // Remaining cards go into sidebar stack
  if (cards.length > 1) {
    const sidebar = document.createElement('div');
    sidebar.className = 'insights-cards-sidebar';
    for (let i = 1; i < cards.length; i++) {
      const card = cards[i];
      card.className = 'insights-card insights-card-small';
      const cols = [...card.children];
      if (cols.length >= 2) {
        cols[0].className = 'insights-card-image';
        cols[1].className = 'insights-card-body';
      }
      sidebar.appendChild(card);
    }
    wrapper.appendChild(sidebar);
  }

  block.textContent = '';
  block.appendChild(wrapper);
}

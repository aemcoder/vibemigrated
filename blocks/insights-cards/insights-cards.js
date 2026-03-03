export default function decorate(block) {
  const cards = [...block.children];

  // Create layout containers
  const featured = document.createElement('div');
  featured.classList.add('insights-cards-featured');

  const sidebar = document.createElement('div');
  sidebar.classList.add('insights-cards-sidebar');

  cards.forEach((card, index) => {
    const cols = [...card.children];
    card.classList.add('insights-cards-card');

    if (cols[0]) cols[0].classList.add('insights-cards-image');
    if (cols[1]) cols[1].classList.add('insights-cards-content');

    // Add category class to h5
    const category = card.querySelector('h5');
    if (category) category.classList.add('insights-cards-category');

    // Add readmore class to last link
    const links = card.querySelectorAll('p');
    const lastP = links[links.length - 1];
    if (lastP) {
      const link = lastP.querySelector('a');
      if (link) link.classList.add('insights-cards-readmore');
    }

    if (index === 0) {
      featured.appendChild(card);
    } else {
      sidebar.appendChild(card);
    }
  });

  block.textContent = '';
  block.appendChild(featured);
  block.appendChild(sidebar);
}

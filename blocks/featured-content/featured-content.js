export default function decorate(block) {
  const cards = [...block.children];
  cards.forEach((card, index) => {
    card.classList.add('featured-content-card');
    card.classList.add(`featured-content-card-${index + 1}`);

    const cols = [...card.children];

    // First column: image
    if (cols[0]) {
      cols[0].classList.add('featured-content-card-image');
      const pic = cols[0].querySelector('picture');
      if (pic) {
        const img = pic.querySelector('img');
        if (img) {
          img.setAttribute('loading', 'eager');
        }
      }
    }

    // Second column: body/text
    if (cols[1]) {
      cols[1].classList.add('featured-content-card-body');

      // Wrap CTA links in a footer
      const links = cols[1].querySelectorAll('a');
      links.forEach((link) => {
        const p = link.closest('p');
        if (p) {
          p.classList.add('featured-content-cta');
          // Add arrow indicator
          if (!link.querySelector('.icon-arrow')) {
            const arrow = document.createElement('span');
            arrow.classList.add('icon-arrow');
            arrow.textContent = '›';
            link.appendChild(arrow);
          }
        }
      });

      // Style the big stat number
      const strong = cols[1].querySelector('strong');
      if (strong) {
        strong.classList.add('featured-content-stat-number');
      }
    }
  });
}

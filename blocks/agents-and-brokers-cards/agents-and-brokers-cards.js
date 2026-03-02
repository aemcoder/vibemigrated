export default function decorate(block) {
  // Each direct child div is a card row with one column
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('agents-and-brokers-card');
    // The single column inside
    const col = card.querySelector(':scope > div');
    if (col) {
      col.classList.add('agents-and-brokers-card-body');
    }
    // Find the picture/img and wrap in icon container
    const picture = card.querySelector('picture');
    if (picture) {
      const iconWrapper = document.createElement('div');
      iconWrapper.classList.add('agents-and-brokers-card-icon');
      picture.parentNode.insertBefore(iconWrapper, picture);
      iconWrapper.appendChild(picture);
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

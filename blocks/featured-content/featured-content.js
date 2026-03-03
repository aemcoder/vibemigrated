export default function decorate(block) {
  // Tag the parent section for full-width layout styling
  const section = block.closest('.section');
  if (section) {
    section.classList.add('featured-content-section');
  }

  const cards = [...block.children];

  cards.forEach((card) => {
    const cols = [...card.children];
    if (cols.length >= 2) {
      const imageCol = cols[0];
      const textCol = cols[1];

      imageCol.classList.add('featured-content-image');
      textCol.classList.add('featured-content-label');

      // Add chevron arrow to the link text
      const link = textCol.querySelector('a');
      if (link) {
        const chevron = document.createElement('span');
        chevron.classList.add('featured-content-chevron');
        chevron.setAttribute('aria-hidden', 'true');
        chevron.textContent = '\u203A';
        link.appendChild(chevron);
      }
    }
  });
}

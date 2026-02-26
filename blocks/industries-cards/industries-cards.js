export default function decorate(block) {
  const rows = [...block.children];
  const heading = rows[0];
  const cta = rows[rows.length - 1];
  const cards = rows.slice(1, -1);

  // Mark heading row
  heading.classList.add('industries-cards-heading');

  // Build cards grid
  const grid = document.createElement('div');
  grid.classList.add('industries-cards-grid');

  cards.forEach((card) => {
    card.classList.add('industries-cards-card');
    const cols = [...card.children];
    if (cols[0]) cols[0].classList.add('industries-cards-card-image');
    if (cols[1]) cols[1].classList.add('industries-cards-card-body');

    // Make entire card clickable by wrapping in anchor
    const link = cols[1]?.querySelector('a');
    if (link) {
      const wrapper = document.createElement('a');
      wrapper.href = link.href;
      wrapper.classList.add('industries-cards-card-link');
      wrapper.setAttribute('aria-label', link.textContent.trim());
      while (card.firstChild) wrapper.append(card.firstChild);
      card.append(wrapper);
    }

    grid.append(card);
  });

  // Mark CTA row
  cta.classList.add('industries-cards-cta');

  // Re-assemble: heading, grid, cta
  block.innerHTML = '';
  block.append(heading);
  block.append(grid);
  block.append(cta);
}

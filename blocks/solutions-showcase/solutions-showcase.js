export default function decorate(block) {
  const rows = [...block.children];

  // First row is the intro text
  const introRow = rows.shift();
  const introText = introRow.textContent.trim();

  // Last row is the CTA
  const ctaRow = rows.pop();
  const ctaLink = ctaRow.querySelector('a');

  // Middle rows are cards
  const cards = rows;

  // Clear block
  block.innerHTML = '';

  // Create main layout container (intro left + cards right)
  const layout = document.createElement('div');
  layout.className = 'solutions-showcase-layout';

  // Intro column
  const introCol = document.createElement('div');
  introCol.className = 'solutions-showcase-intro';
  const h3 = document.createElement('h3');
  h3.textContent = introText;
  introCol.appendChild(h3);
  layout.appendChild(introCol);

  // Cards grid
  const grid = document.createElement('div');
  grid.className = 'solutions-showcase-grid';

  cards.forEach((card) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'solutions-showcase-card';

    const picture = card.querySelector('picture');
    const link = card.querySelector('a');

    // Card image
    if (picture) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'solutions-showcase-card-image';
      imgWrap.appendChild(picture.cloneNode(true));
      cardEl.appendChild(imgWrap);
    }

    // Card label (green bar)
    const label = document.createElement('div');
    label.className = 'solutions-showcase-card-label';
    if (link) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.textContent.trim();
      const chevron = document.createElement('span');
      chevron.className = 'solutions-showcase-chevron';
      chevron.textContent = '\u203A';
      a.appendChild(chevron);
      label.appendChild(a);
      // Wrap entire card in link for accessibility
      cardEl.addEventListener('click', () => { window.location.href = link.href; });
      cardEl.style.cursor = 'pointer';
    }
    cardEl.appendChild(label);

    grid.appendChild(cardEl);
  });

  layout.appendChild(grid);
  block.appendChild(layout);

  // CTA button
  if (ctaLink) {
    const ctaWrap = document.createElement('div');
    ctaWrap.className = 'solutions-showcase-cta';
    const a = document.createElement('a');
    a.href = ctaLink.href;
    a.textContent = ctaLink.textContent.trim();
    const chevron = document.createElement('span');
    chevron.className = 'solutions-showcase-chevron';
    chevron.textContent = '\u203A';
    a.appendChild(chevron);
    ctaWrap.appendChild(a);
    block.appendChild(ctaWrap);
  }
}

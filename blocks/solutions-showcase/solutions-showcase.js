export default function decorate(block) {
  const rows = [...block.children];

  // First row is the intro heading
  const introRow = rows.shift();
  const introDiv = document.createElement('div');
  introDiv.className = 'solutions-showcase-intro';
  introDiv.innerHTML = introRow.querySelector('h3')?.outerHTML || '';

  // Last row is the CTA button
  const ctaRow = rows.pop();
  const ctaDiv = document.createElement('div');
  ctaDiv.className = 'solutions-showcase-cta';
  const ctaLink = ctaRow.querySelector('a');
  if (ctaLink) {
    ctaLink.className = 'solutions-showcase-btn';
    const chevron = document.createElement('span');
    chevron.className = 'solutions-showcase-chevron';
    chevron.textContent = '\u203A';
    ctaLink.appendChild(chevron);
    ctaDiv.appendChild(ctaLink);
  }

  // Middle rows are cards
  const cardsGrid = document.createElement('div');
  cardsGrid.className = 'solutions-showcase-grid';

  rows.forEach((row) => {
    const cols = [...row.children];
    const imageCol = cols[0];
    const textCol = cols[1];

    const card = document.createElement('div');
    card.className = 'solutions-showcase-card';

    const link = textCol?.querySelector('a');
    const picture = imageCol?.querySelector('picture');

    const cardLink = document.createElement('a');
    cardLink.href = link ? link.href : '#';
    cardLink.className = 'solutions-showcase-card-link';

    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'solutions-showcase-card-image';
    if (picture) imageWrapper.appendChild(picture);

    const label = document.createElement('div');
    label.className = 'solutions-showcase-card-label';
    const labelText = document.createElement('span');
    labelText.textContent = link ? link.textContent.trim() : '';
    const chevron = document.createElement('span');
    chevron.className = 'solutions-showcase-chevron';
    chevron.textContent = '\u203A';
    label.appendChild(labelText);
    label.appendChild(chevron);

    cardLink.appendChild(imageWrapper);
    cardLink.appendChild(label);
    card.appendChild(cardLink);
    cardsGrid.appendChild(card);
  });

  // Build layout: intro on left, cards on right
  const layout = document.createElement('div');
  layout.className = 'solutions-showcase-layout';
  layout.appendChild(introDiv);
  layout.appendChild(cardsGrid);

  block.textContent = '';
  block.appendChild(layout);
  block.appendChild(ctaDiv);
}

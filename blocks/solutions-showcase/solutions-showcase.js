export default function decorate(block) {
  // Extract all rows from the block
  const rows = [...block.children];
  if (!rows.length) return;

  // First row is the intro content (heading + description text)
  const introRow = rows[0];
  const introDiv = introRow.querySelector('div');
  const introWrapper = document.createElement('div');
  introWrapper.className = 'solutions-showcase-intro';
  if (introDiv) {
    introWrapper.innerHTML = introDiv.innerHTML;
  }

  // Last row is the CTA button row
  const ctaRow = rows[rows.length - 1];
  const ctaWrapper = document.createElement('div');
  ctaWrapper.className = 'solutions-showcase-cta';
  const ctaDiv = ctaRow.querySelector('div');
  if (ctaDiv) {
    ctaWrapper.innerHTML = ctaDiv.innerHTML;
  }

  // Middle rows are the card items
  const cardRows = rows.slice(1, rows.length - 1);
  const cardsGrid = document.createElement('div');
  cardsGrid.className = 'solutions-showcase-grid';

  cardRows.forEach((row) => {
    const card = document.createElement('div');
    card.className = 'solutions-showcase-card';

    const cols = [...row.children];
    // Column 0: image, Column 1: text with link
    const imgCol = cols[0];
    const textCol = cols[1];

    // Get the image
    const pic = imgCol ? imgCol.querySelector('picture') : null;
    if (pic) {
      const imgWrapper = document.createElement('div');
      imgWrapper.className = 'solutions-showcase-card-image';
      imgWrapper.appendChild(pic);
      card.appendChild(imgWrapper);
    }

    // Get the text and link
    if (textCol) {
      const label = document.createElement('div');
      label.className = 'solutions-showcase-card-label';

      const link = textCol.querySelector('a');
      const heading = textCol.querySelector('h2, h3, h4, p');
      const text = heading ? heading.textContent.trim() : '';

      if (link) {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = text;
        // Add chevron
        const chevron = document.createElement('span');
        chevron.className = 'solutions-showcase-chevron';
        chevron.textContent = '\u203A';
        a.appendChild(chevron);
        label.appendChild(a);
      } else {
        label.textContent = text;
      }

      card.appendChild(label);
    }

    cardsGrid.appendChild(card);
  });

  // Build the two-column layout
  const layout = document.createElement('div');
  layout.className = 'solutions-showcase-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'solutions-showcase-left';
  leftCol.appendChild(introWrapper);

  const rightCol = document.createElement('div');
  rightCol.className = 'solutions-showcase-right';
  rightCol.appendChild(cardsGrid);

  layout.appendChild(leftCol);
  layout.appendChild(rightCol);

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(layout);
  block.appendChild(ctaWrapper);
}

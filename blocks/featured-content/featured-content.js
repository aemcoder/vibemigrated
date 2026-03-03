export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row is the intro/heading
  const introRow = rows[0];
  const introDiv = document.createElement('div');
  introDiv.className = 'featured-content-intro';
  introDiv.innerHTML = introRow.querySelector(':scope > div').innerHTML;

  // Last row is the CTA
  const ctaRow = rows[rows.length - 1];
  const ctaDiv = document.createElement('div');
  ctaDiv.className = 'featured-content-cta';
  // Check if last row has no image (it's the CTA)
  const lastHasImage = ctaRow.querySelector('img');
  let cardRows;
  if (!lastHasImage) {
    ctaDiv.innerHTML = ctaRow.querySelector(':scope > div').innerHTML;
    cardRows = rows.slice(1, -1);
  } else {
    cardRows = rows.slice(1);
  }

  // Build card grid
  const grid = document.createElement('div');
  grid.className = 'featured-content-grid';

  cardRows.forEach((row) => {
    const card = document.createElement('div');
    card.className = 'featured-content-card';

    const cols = [...row.children];
    const imageCol = cols[0];
    const textCol = cols[1];

    // Card image
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'featured-content-card-image';
    const pic = imageCol.querySelector('picture');
    if (pic) imageWrapper.appendChild(pic);
    card.appendChild(imageWrapper);

    // Card label (green bar with text + chevron)
    const labelWrapper = document.createElement('div');
    labelWrapper.className = 'featured-content-card-label';
    const link = textCol ? textCol.querySelector('a') : null;
    if (link) {
      const labelLink = document.createElement('a');
      labelLink.href = link.href;
      labelLink.textContent = link.textContent;
      // Add chevron
      const chevron = document.createElement('span');
      chevron.className = 'featured-content-chevron';
      chevron.setAttribute('aria-hidden', 'true');
      labelLink.appendChild(chevron);
      labelWrapper.appendChild(labelLink);
    } else if (textCol) {
      labelWrapper.innerHTML = textCol.innerHTML;
    }
    card.appendChild(labelWrapper);

    grid.appendChild(card);
  });

  // Build main layout
  const layout = document.createElement('div');
  layout.className = 'featured-content-layout';
  layout.appendChild(introDiv);
  layout.appendChild(grid);

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(layout);
  if (!lastHasImage && ctaDiv.innerHTML.trim()) {
    block.appendChild(ctaDiv);
  }
}

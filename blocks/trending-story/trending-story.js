export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Feature story (single column with h2, image, title, category)
  // Row 1: Featured articles heading (single column with h2)
  // Rows 2..N-1: Article cards (2 columns: image | text)
  // Row N-1 (last): CTA button

  // Build left column — feature story
  const featureCol = document.createElement('div');
  featureCol.classList.add('trending-story-feature');
  if (rows[0]) {
    // Unwrap the inner column div, move its children directly
    const inner = rows[0].querySelector(':scope > div');
    if (inner) {
      while (inner.firstChild) featureCol.appendChild(inner.firstChild);
    }
  }

  // Build right column — articles + CTA
  const articlesCol = document.createElement('div');
  articlesCol.classList.add('trending-story-sidebar');

  // Articles heading (row 1)
  if (rows[1]) {
    const headingDiv = document.createElement('div');
    headingDiv.classList.add('trending-story-sidebar-heading');
    const inner = rows[1].querySelector(':scope > div');
    if (inner) {
      while (inner.firstChild) headingDiv.appendChild(inner.firstChild);
    }
    articlesCol.appendChild(headingDiv);
  }

  // Article card rows (rows 2 to second-to-last)
  const cardList = document.createElement('div');
  cardList.classList.add('trending-story-card-list');
  for (let i = 2; i < rows.length - 1; i += 1) {
    rows[i].classList.add('trending-story-card');
    const cols = [...rows[i].children];
    if (cols[0]) cols[0].classList.add('trending-story-card-image');
    if (cols[1]) cols[1].classList.add('trending-story-card-body');
    cardList.appendChild(rows[i]);
  }
  articlesCol.appendChild(cardList);

  // CTA row (last row)
  const ctaRow = rows[rows.length - 1];
  if (ctaRow) {
    ctaRow.classList.add('trending-story-cta');
    // Convert strong>a to styled button
    const link = ctaRow.querySelector('a');
    if (link) link.classList.add('trending-story-cta-btn');
    articlesCol.appendChild(ctaRow);
  }

  // Rebuild block
  block.textContent = '';
  block.appendChild(featureCol);
  block.appendChild(articlesCol);
}

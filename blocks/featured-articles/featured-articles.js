export default function decorate(block) {
  // Strip EDS auto-decorated button classes from all links
  block.querySelectorAll('.button-container').forEach((el) => {
    const parent = el.parentElement;
    while (el.firstChild) parent.insertBefore(el.firstChild, el);
    el.remove();
  });
  block.querySelectorAll('a.button').forEach((a) => {
    a.classList.remove('button', 'primary', 'secondary');
  });

  const rows = [...block.children];

  // Create two-column layout
  const trendingCol = document.createElement('div');
  trendingCol.className = 'featured-articles-trending';

  const featuredCol = document.createElement('div');
  featuredCol.className = 'featured-articles-sidebar';

  // First row is the trending story
  if (rows.length > 0) {
    const trendingRow = rows[0];
    trendingRow.className = 'featured-articles-trending-card';
    const cols = [...trendingRow.children];
    if (cols.length >= 2) {
      cols[0].className = 'featured-articles-trending-image';
      cols[1].className = 'featured-articles-trending-content';
      // Move heading ABOVE the image (source has heading on top)
      const heading = cols[1].querySelector('h2');
      if (heading) {
        trendingRow.insertBefore(heading, cols[0]);
      }
    }
    trendingCol.append(trendingRow);
  }

  // Add "Featured articles" heading to sidebar
  const sidebarHeading = document.createElement('h2');
  sidebarHeading.textContent = 'Featured articles';
  featuredCol.append(sidebarHeading);

  // Determine which rows are article cards vs CTA
  const remainingRows = rows.slice(1);
  const lastRow = remainingRows[remainingRows.length - 1];
  const lastRowHasImage = lastRow && lastRow.querySelector('img');

  const cardRows = lastRowHasImage ? remainingRows : remainingRows.slice(0, -1);
  const ctaRow = lastRowHasImage ? null : lastRow;

  // Build the card list
  const cardList = document.createElement('div');
  cardList.className = 'featured-articles-card-list';

  cardRows.forEach((row) => {
    row.className = 'featured-articles-card';
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].className = 'featured-articles-card-image';
      cols[1].className = 'featured-articles-card-content';
    }
    cardList.append(row);
  });

  featuredCol.append(cardList);

  // CTA button
  if (ctaRow) {
    ctaRow.className = 'featured-articles-cta';
    const link = ctaRow.querySelector('a');
    if (link) {
      link.className = 'featured-articles-cta-button';
    }
    featuredCol.append(ctaRow);
  }

  block.textContent = '';
  block.append(trendingCol, featuredCol);
}

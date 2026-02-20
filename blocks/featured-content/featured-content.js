export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, i) => {
    row.classList.add('featured-content-row', `featured-content-row-${i + 1}`);
    const cols = [...row.children];
    cols.forEach((col, j) => {
      col.classList.add('featured-content-col', `featured-content-col-${j + 1}`);
    });
  });

  // Row 1: Quote panel + Presentations card
  if (rows[0]) {
    const quoteCol = rows[0].children[0];
    if (quoteCol) {
      quoteCol.classList.add('featured-content-quote');
      // Add decorative quote mark
      const quoteIcon = document.createElement('span');
      quoteIcon.className = 'featured-content-quote-icon';
      quoteIcon.setAttribute('aria-hidden', 'true');
      quoteCol.prepend(quoteIcon);
      // Make the picture a background
      const pic = quoteCol.querySelector('picture');
      if (pic) {
        pic.classList.add('featured-content-bg-image');
      }
      // Style the blockquote
      const bq = quoteCol.querySelector('blockquote');
      if (bq) bq.classList.add('featured-content-quote-text');
      // Style the citation
      const em = quoteCol.querySelector('em');
      if (em) em.classList.add('featured-content-cite');
    }

    const presentCol = rows[0].children[1];
    if (presentCol) {
      presentCol.classList.add('featured-content-presentations');
      const pic = presentCol.querySelector('picture');
      if (pic) pic.classList.add('featured-content-bg-image');
    }
  }

  // Row 2: Stats + Cell therapy + Science centres
  if (rows[1]) {
    const statsCol = rows[1].children[0];
    if (statsCol) {
      statsCol.classList.add('featured-content-stats');
      const h2 = statsCol.querySelector('h2');
      if (h2) h2.classList.add('featured-content-stat-number');
    }

    const cellCol = rows[1].children[1];
    if (cellCol) {
      cellCol.classList.add('featured-content-image-card');
      const pic = cellCol.querySelector('picture');
      if (pic) pic.classList.add('featured-content-bg-image');
    }

    const scienceCol = rows[1].children[2];
    if (scienceCol) {
      scienceCol.classList.add('featured-content-overlay-card');
      const pic = scienceCol.querySelector('picture');
      if (pic) pic.classList.add('featured-content-bg-image');
    }
  }

  // Row 3: Sustainability + Media
  if (rows[2]) {
    const sustainCol = rows[2].children[0];
    if (sustainCol) {
      sustainCol.classList.add('featured-content-sustainability');
      const pic = sustainCol.querySelector('picture');
      if (pic) pic.classList.add('featured-content-bg-image');
    }

    const mediaCol = rows[2].children[1];
    if (mediaCol) {
      mediaCol.classList.add('featured-content-media');
    }
  }

  // Remove button classes from all links (prevent global button styles)
  block.querySelectorAll('a').forEach((a) => {
    a.classList.remove('button', 'primary', 'secondary');
    const wrapper = a.closest('.button-container');
    if (wrapper) {
      wrapper.classList.remove('button-container');
      wrapper.classList.add('featured-content-link-wrapper');
    }
  });
}

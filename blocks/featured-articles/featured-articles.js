export default async function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 4) return;

  // Row 0: Trending story (large left card) - image cell + text cell
  // Row 1: Featured article 1 (small right card) - image cell + text cell
  // Row 2: Featured article 2 (small right card) - image cell + text cell
  // Row 3: CTA button

  const trendingRow = rows[0];
  const article1Row = rows[1];
  const article2Row = rows[2];
  const ctaRow = rows[3];

  // Build trending story card
  const trendingCells = [...trendingRow.children];
  const trendingCard = document.createElement('article');
  trendingCard.classList.add('featured-articles-trending');
  if (trendingCells[0]) {
    const imgWrap = document.createElement('div');
    imgWrap.classList.add('featured-articles-trending-img');
    imgWrap.append(...trendingCells[0].childNodes);
    trendingCard.append(imgWrap);
  }
  if (trendingCells[1]) {
    const textWrap = document.createElement('div');
    textWrap.classList.add('featured-articles-trending-text');
    textWrap.append(...trendingCells[1].childNodes);
    // Style the heading
    const h2 = textWrap.querySelector('h2');
    if (h2) h2.classList.add('featured-articles-section-title');
    // Style the category link (last p with a link)
    const paras = textWrap.querySelectorAll('p');
    if (paras.length >= 2) {
      paras[paras.length - 1].classList.add('featured-articles-category');
    }
    trendingCard.append(textWrap);
  }

  // Build featured articles list
  const articlesList = document.createElement('div');
  articlesList.classList.add('featured-articles-list');

  // Heading for featured articles
  const listHeading = document.createElement('h2');
  listHeading.classList.add('featured-articles-section-title');
  listHeading.textContent = 'Featured articles';
  articlesList.append(listHeading);

  [article1Row, article2Row].forEach((row) => {
    const cells = [...row.children];
    const card = document.createElement('article');
    card.classList.add('featured-articles-card');

    if (cells[0]) {
      const imgWrap = document.createElement('div');
      imgWrap.classList.add('featured-articles-card-img');
      imgWrap.append(...cells[0].childNodes);
      card.append(imgWrap);
    }
    if (cells[1]) {
      const textWrap = document.createElement('div');
      textWrap.classList.add('featured-articles-card-text');
      textWrap.append(...cells[1].childNodes);
      // Style the category link (last p)
      const paras = textWrap.querySelectorAll('p');
      if (paras.length >= 2) {
        paras[paras.length - 1].classList.add('featured-articles-category');
      }
      card.append(textWrap);
    }
    articlesList.append(card);
  });

  // CTA
  const ctaCells = [...ctaRow.children];
  if (ctaCells[0]) {
    const ctaWrap = document.createElement('div');
    ctaWrap.classList.add('featured-articles-cta');
    ctaWrap.append(...ctaCells[0].childNodes);
    articlesList.append(ctaWrap);
  }

  // Clear block and rebuild
  block.textContent = '';
  block.append(trendingCard, articlesList);
}

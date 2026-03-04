export default function decorate(block) {
  const rows = [...block.children];

  // Create main two-column layout
  const layout = document.createElement('div');
  layout.className = 'trending-story-layout';

  // --- Left column: Featured story (row 0) ---
  const featured = document.createElement('div');
  featured.className = 'trending-story-featured';

  const featuredHeading = document.createElement('h2');
  featuredHeading.textContent = 'Trending story';
  featured.appendChild(featuredHeading);

  if (rows[0]) {
    rows[0].classList.add('trending-story-card', 'trending-story-card-featured');
    // First column = image, second column = text
    const cols = [...rows[0].children];
    if (cols[0]) cols[0].classList.add('trending-story-card-image');
    if (cols[1]) cols[1].classList.add('trending-story-card-body');

    // Mark category link (last <p> in body)
    if (cols[1]) {
      const paragraphs = cols[1].querySelectorAll('p');
      if (paragraphs.length > 1) {
        paragraphs[paragraphs.length - 1].classList.add('trending-story-category');
      }
    }

    featured.appendChild(rows[0]);
  }

  layout.appendChild(featured);

  // --- Right column: Featured articles (rows 1-2) + CTA (row 3) ---
  const articles = document.createElement('div');
  articles.className = 'trending-story-articles';

  const articlesHeading = document.createElement('h2');
  articlesHeading.textContent = 'Featured articles';
  articles.appendChild(articlesHeading);

  const articleList = document.createElement('div');
  articleList.className = 'trending-story-article-list';

  [rows[1], rows[2]].forEach((row) => {
    if (!row) return;
    row.classList.add('trending-story-card', 'trending-story-card-article');
    const cols = [...row.children];
    if (cols[0]) cols[0].classList.add('trending-story-card-image');
    if (cols[1]) {
      cols[1].classList.add('trending-story-card-body');
      const paragraphs = cols[1].querySelectorAll('p');
      if (paragraphs.length > 1) {
        paragraphs[paragraphs.length - 1].classList.add('trending-story-category');
      }
    }
    articleList.appendChild(row);
  });

  articles.appendChild(articleList);

  // CTA row (row 3)
  if (rows[3]) {
    rows[3].classList.add('trending-story-cta');
    const link = rows[3].querySelector('a');
    if (link) {
      link.classList.add('trending-story-cta-button');
      // Add arrow icon
      const arrow = document.createElement('span');
      arrow.className = 'trending-story-cta-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      link.appendChild(arrow);
    }
    articles.appendChild(rows[3]);
  }

  layout.appendChild(articles);

  // Replace block content
  block.textContent = '';
  block.appendChild(layout);
}

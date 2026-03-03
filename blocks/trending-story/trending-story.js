export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // Row 0 = featured story, Rows 1..n-1 = sidebar articles, last row = CTA (if no image)
  const featuredRow = rows[0];
  const articleRows = [];
  let ctaRow = null;

  for (let i = 1; i < rows.length; i += 1) {
    const hasImage = rows[i].querySelector('picture');
    if (hasImage) {
      articleRows.push(rows[i]);
    } else {
      ctaRow = rows[i];
    }
  }

  // Build the two-column wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'trending-story-layout';

  // === Left column: Featured story ===
  const leftCol = document.createElement('div');
  leftCol.className = 'trending-story-featured';

  const featuredCols = [...featuredRow.children];
  const featuredImg = featuredCols[0];
  const featuredText = featuredCols[1];

  // Section label (h3 "Trending story")
  const sectionLabel = featuredText?.querySelector('h3');
  if (sectionLabel) {
    sectionLabel.className = 'trending-story-label';
    leftCol.appendChild(sectionLabel);
  }

  // Featured image
  if (featuredImg) {
    featuredImg.className = 'trending-story-featured-image';
    leftCol.appendChild(featuredImg);
  }

  // Featured text content (title + category)
  if (featuredText) {
    featuredText.className = 'trending-story-featured-text';
    leftCol.appendChild(featuredText);
  }

  // === Right column: Sidebar ===
  const rightCol = document.createElement('div');
  rightCol.className = 'trending-story-sidebar';

  // Sidebar heading
  const sidebarTitle = document.createElement('h2');
  sidebarTitle.className = 'trending-story-sidebar-title';
  sidebarTitle.textContent = 'Featured articles';
  rightCol.appendChild(sidebarTitle);

  // Article cards
  const articlesList = document.createElement('div');
  articlesList.className = 'trending-story-articles';

  articleRows.forEach((row) => {
    const cols = [...row.children];
    const article = document.createElement('div');
    article.className = 'trending-story-article';

    const imgCol = cols[0];
    const textCol = cols[1];

    if (imgCol) {
      imgCol.className = 'trending-story-article-image';
      article.appendChild(imgCol);
    }
    if (textCol) {
      textCol.className = 'trending-story-article-text';
      article.appendChild(textCol);
    }

    articlesList.appendChild(article);
  });

  rightCol.appendChild(articlesList);

  // CTA button
  if (ctaRow) {
    const cta = document.createElement('div');
    cta.className = 'trending-story-cta';
    const link = ctaRow.querySelector('a');
    if (link) {
      link.className = 'trending-story-cta-button';
      cta.appendChild(link);
    }
    rightCol.appendChild(cta);
  }

  wrapper.appendChild(leftCol);
  wrapper.appendChild(rightCol);

  block.textContent = '';
  block.appendChild(wrapper);
}

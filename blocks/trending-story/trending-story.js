export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 4) return;

  // Row 0: headings ("Trending story" | "Featured articles")
  const headingsRow = rows[0];
  const headingCols = [...headingsRow.children];
  const featuredHeading = headingCols[0]?.querySelector('h2');
  const articlesHeading = headingCols[1]?.querySelector('h2');

  // Row 1: featured story (image | title + category)
  const featuredStory = rows[1];

  // Rows 2..n-2: article cards
  const articleCards = rows.slice(2, rows.length - 1);

  // Last row: CTA
  const ctaRow = rows[rows.length - 1];

  // Build left column — featured story
  const leftCol = document.createElement('div');
  leftCol.className = 'trending-story-featured';
  if (featuredHeading) {
    featuredHeading.className = 'trending-story-heading';
    leftCol.appendChild(featuredHeading);
  }
  featuredStory.className = 'trending-story-card trending-story-card--featured';
  // Make image column and text column stack vertically
  const featuredCols = [...featuredStory.children];
  if (featuredCols[0]) featuredCols[0].className = 'trending-story-card-image';
  if (featuredCols[1]) featuredCols[1].className = 'trending-story-card-body';
  leftCol.appendChild(featuredStory);

  // Build right column — articles + CTA
  const rightCol = document.createElement('div');
  rightCol.className = 'trending-story-articles';
  if (articlesHeading) {
    articlesHeading.className = 'trending-story-heading';
    rightCol.appendChild(articlesHeading);
  }

  const list = document.createElement('div');
  list.className = 'trending-story-list';
  articleCards.forEach((card) => {
    card.className = 'trending-story-card trending-story-card--article';
    const cols = [...card.children];
    if (cols[0]) cols[0].className = 'trending-story-card-image';
    if (cols[1]) cols[1].className = 'trending-story-card-body';
    list.appendChild(card);
  });
  rightCol.appendChild(list);

  // CTA row
  if (ctaRow) {
    ctaRow.className = 'trending-story-cta';
    const link = ctaRow.querySelector('a');
    if (link) {
      link.className = 'trending-story-cta-button';
    }
    rightCol.appendChild(ctaRow);
  }

  // Remove headings row and rebuild block
  block.textContent = '';
  block.appendChild(leftCol);
  block.appendChild(rightCol);
}

export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column layout grid
  const grid = document.createElement('div');
  grid.className = 'trending-story-grid';

  const featuredCol = document.createElement('div');
  featuredCol.className = 'trending-story-featured';

  const articlesCol = document.createElement('div');
  articlesCol.className = 'trending-story-articles';

  // Row 0: Featured story → left column
  if (rows[0]) {
    rows[0].classList.add('featured-story');
    featuredCol.append(rows[0]);
  }

  // Row 1: "Featured articles" heading → right column
  if (rows[1]) {
    rows[1].classList.add('articles-heading');
    articlesCol.append(rows[1]);
  }

  // Rows 2-3: Article cards → right column
  for (let i = 2; i <= 3 && i < rows.length; i += 1) {
    rows[i].classList.add('article-card');
    articlesCol.append(rows[i]);
  }

  // Row 4: CTA → right column
  if (rows[4]) {
    rows[4].classList.add('trending-story-cta');
    articlesCol.append(rows[4]);
  }

  // Remove auto-button decoration from title/category links (keep for CTA)
  [...featuredCol.querySelectorAll('.button-container'), ...articlesCol.querySelectorAll('.article-card .button-container')].forEach((el) => {
    el.classList.remove('button-container');
    el.querySelectorAll('.button').forEach((btn) => btn.classList.remove('button'));
  });

  grid.append(featuredCol, articlesCol);
  block.textContent = '';
  block.append(grid);
}

export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column wrapper
  const wrapper = document.createElement('div');
  wrapper.classList.add('trending-story-wrapper');

  // Left column: featured story
  const leftCol = document.createElement('div');
  leftCol.classList.add('trending-story-featured');

  // Right column: featured articles
  const rightCol = document.createElement('div');
  rightCol.classList.add('trending-story-articles');

  rows.forEach((row, index) => {
    const cols = [...row.children];

    if (index === 0) {
      // First row: featured story (single column with h2, picture, p, p)
      row.classList.add('featured-story');
      leftCol.appendChild(row);
    } else if (cols.length === 1 && row.querySelector('h2')) {
      // Section heading row ("Featured articles")
      row.classList.add('articles-heading');
      rightCol.appendChild(row);
    } else if (cols.length === 2 && row.querySelector('picture')) {
      // Article card row (image col + text col)
      row.classList.add('article-card');
      rightCol.appendChild(row);
    } else {
      // CTA button row
      row.classList.add('articles-cta');
      rightCol.appendChild(row);
    }
  });

  wrapper.appendChild(leftCol);
  wrapper.appendChild(rightCol);

  block.textContent = '';
  block.appendChild(wrapper);
}

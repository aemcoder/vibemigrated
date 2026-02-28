export default function decorate(block) {
  const rows = [...block.children];

  // First row is the featured/trending story (large hero card)
  if (rows.length > 0) {
    const featuredRow = rows[0];
    featuredRow.classList.add('trending-stories-featured');

    // Wrap content cols
    const cols = [...featuredRow.children];
    if (cols[0]) cols[0].classList.add('trending-stories-featured-image');
    if (cols[1]) cols[1].classList.add('trending-stories-featured-content');

    // Add "Trending story" heading
    const heading = document.createElement('h2');
    heading.textContent = 'Trending story';
    featuredRow.prepend(heading);
  }

  // Middle rows are the article cards — wrap them in a container
  const articleRows = rows.slice(1, -1);
  if (articleRows.length > 0) {
    const articlesWrapper = document.createElement('div');
    articlesWrapper.classList.add('trending-stories-articles');

    // Add "Featured articles" heading
    const heading = document.createElement('h2');
    heading.textContent = 'Featured articles';
    articlesWrapper.appendChild(heading);

    const articleList = document.createElement('div');
    articleList.classList.add('trending-stories-article-list');

    articleRows.forEach((row) => {
      row.classList.add('trending-stories-article');
      const cols = [...row.children];
      if (cols[0]) cols[0].classList.add('trending-stories-article-image');
      if (cols[1]) cols[1].classList.add('trending-stories-article-content');
      articleList.appendChild(row);
    });

    articlesWrapper.appendChild(articleList);

    // Last row is the CTA button
    const lastRow = rows[rows.length - 1];
    if (lastRow) {
      lastRow.classList.add('trending-stories-cta');
      // Style the link as a button
      const link = lastRow.querySelector('a');
      if (link) {
        link.classList.add('trending-stories-cta-button');
      }
      articlesWrapper.appendChild(lastRow);
    }

    block.appendChild(articlesWrapper);
  }
}

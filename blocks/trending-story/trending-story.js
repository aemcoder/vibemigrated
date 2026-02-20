export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Feature story (image + "Trending story" heading + title + category)
  const featureRow = rows[0];

  // Build feature column (left side)
  const featureCol = document.createElement('div');
  featureCol.classList.add('trending-story-feature');

  const featureImageCell = featureRow.children[0];
  const featureContentCell = featureRow.children[1];

  const featureHeading = featureContentCell.querySelector('h2');
  const featureParagraphs = [...featureContentCell.querySelectorAll('p')];
  const featureImage = featureImageCell.querySelector('picture');

  if (featureHeading) featureCol.appendChild(featureHeading);
  if (featureImage) {
    const imgWrapper = document.createElement('div');
    imgWrapper.classList.add('trending-story-feature-image');
    imgWrapper.appendChild(featureImage);
    featureCol.appendChild(imgWrapper);
  }
  featureParagraphs.forEach((p) => featureCol.appendChild(p));

  // Build articles column (right side)
  const articlesCol = document.createElement('div');
  articlesCol.classList.add('trending-story-articles');

  // Row 1: "Featured articles" heading row
  const articlesHeadingRow = rows[1];
  const articlesHeading = articlesHeadingRow.querySelector('h2');
  if (articlesHeading) articlesCol.appendChild(articlesHeading);

  // Article list container
  const articleList = document.createElement('div');
  articleList.classList.add('trending-story-list');

  // Article rows (rows 2 through second-to-last)
  for (let i = 2; i < rows.length - 1; i += 1) {
    const row = rows[i];
    row.classList.add('trending-story-article');
    articleList.appendChild(row);
  }
  articlesCol.appendChild(articleList);

  // Last row is the CTA
  const ctaRow = rows[rows.length - 1];
  ctaRow.classList.add('trending-story-cta');
  articlesCol.appendChild(ctaRow);

  // Clear and rebuild block with two-column layout
  block.textContent = '';
  block.appendChild(featureCol);
  block.appendChild(articlesCol);
}

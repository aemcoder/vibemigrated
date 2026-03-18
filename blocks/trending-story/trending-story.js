export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the featured story
  const featureRow = rows[0];
  featureRow.classList.add('trending-story-feature');

  // Last row is the CTA
  const ctaRow = rows[rows.length - 1];

  // Middle rows are article cards
  const articleRows = rows.slice(1, rows.length - 1);

  // Build left column from feature row
  const leftCol = document.createElement('div');
  leftCol.className = 'trending-story-left';
  const featureCell = featureRow.querySelector(':scope > div');
  if (featureCell) {
    // Move the heading above image
    const heading = featureCell.querySelector('h2');
    if (heading) {
      heading.classList.add('trending-story-section-title');
      leftCol.appendChild(heading);
    }
    // Move image
    const imgP = featureCell.querySelector('p:has(picture)');
    if (imgP) {
      imgP.classList.add('trending-story-feature-img');
      leftCol.appendChild(imgP);
    }
    // Move remaining content (description + category)
    const remainingPs = featureCell.querySelectorAll('p');
    remainingPs.forEach((p, i) => {
      if (i === 0) {
        p.classList.add('trending-story-description');
      } else {
        p.classList.add('trending-story-category');
      }
      leftCol.appendChild(p);
    });
  }

  // Build right column with articles
  const rightCol = document.createElement('div');
  rightCol.className = 'trending-story-right';

  const articlesHeading = document.createElement('h2');
  articlesHeading.className = 'trending-story-section-title';
  articlesHeading.textContent = 'Featured articles';
  rightCol.appendChild(articlesHeading);

  const articleList = document.createElement('div');
  articleList.className = 'trending-story-article-list';

  articleRows.forEach((row) => {
    const card = document.createElement('div');
    card.className = 'trending-story-card';

    const cell = row.querySelector(':scope > div');
    if (cell) {
      const cardImg = document.createElement('div');
      cardImg.className = 'trending-story-card-img';
      const imgP = cell.querySelector('p:has(picture)');
      if (imgP) cardImg.appendChild(imgP);
      card.appendChild(cardImg);

      const cardContent = document.createElement('div');
      cardContent.className = 'trending-story-card-content';
      const ps = cell.querySelectorAll('p');
      ps.forEach((p, i) => {
        if (i === 0) {
          p.classList.add('trending-story-card-title');
        } else {
          p.classList.add('trending-story-category');
        }
        cardContent.appendChild(p);
      });
      card.appendChild(cardContent);
    }
    articleList.appendChild(card);
  });

  rightCol.appendChild(articleList);

  // Add CTA
  const ctaCell = ctaRow.querySelector(':scope > div');
  if (ctaCell) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'trending-story-cta';
    // Style the link as a button
    const link = ctaCell.querySelector('a');
    if (link) {
      link.classList.add('trending-story-btn');
      ctaWrapper.appendChild(link);
    }
    rightCol.appendChild(ctaWrapper);
  }

  // Replace block content with two columns
  block.textContent = '';
  block.appendChild(leftCol);
  block.appendChild(rightCol);
}

export default function decorate(block) {
  const rows = [...block.children];

  // Create the two-column layout
  const featureCol = document.createElement('div');
  featureCol.className = 'trending-story-feature';

  const sidebarCol = document.createElement('div');
  sidebarCol.className = 'trending-story-sidebar';

  // Row 0: Featured story (large image + title + category)
  if (rows[0]) {
    const cells = [...rows[0].children];
    const imageCell = cells[0];
    const contentCell = cells[1];

    // Extract heading and move to column header
    const heading = contentCell?.querySelector('h2');
    if (heading) {
      featureCol.appendChild(heading);
    }

    // Feature image
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'trending-story-feature-image';
    const pic = imageCell?.querySelector('picture');
    if (pic) imageWrapper.appendChild(pic);
    featureCol.appendChild(imageWrapper);

    // Feature text content (title + category)
    const textWrapper = document.createElement('div');
    textWrapper.className = 'trending-story-feature-text';
    const remaining = [...contentCell.children];
    remaining.forEach((child) => {
      // Mark category links (wrapped in <em>)
      if (child.querySelector('em')) {
        child.classList.add('trending-story-category');
      }
      textWrapper.appendChild(child);
    });
    featureCol.appendChild(textWrapper);
  }

  // Rows 1-2: Trending story articles (small image + title + category)
  const storiesList = document.createElement('div');
  storiesList.className = 'trending-story-list';

  let sidebarHeading = null;

  rows.slice(1, 3).forEach((row, index) => {
    const cells = [...row.children];
    const imageCell = cells[0];
    const contentCell = cells[1];

    // Get "Featured articles" heading from first trending story
    if (index === 0 && contentCell) {
      const heading = contentCell.querySelector('h2');
      if (heading) {
        sidebarHeading = heading;
      }
    }

    const article = document.createElement('div');
    article.className = 'trending-story-article';

    // Article thumbnail
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'trending-story-article-image';
    const pic = imageCell?.querySelector('picture');
    if (pic) imgWrapper.appendChild(pic);
    article.appendChild(imgWrapper);

    // Article text
    const textWrapper = document.createElement('div');
    textWrapper.className = 'trending-story-article-text';
    if (contentCell) {
      [...contentCell.children].forEach((child) => {
        if (child.querySelector('em')) {
          child.classList.add('trending-story-category');
        }
        textWrapper.appendChild(child);
      });
    }
    article.appendChild(textWrapper);

    storiesList.appendChild(article);
  });

  if (sidebarHeading) sidebarCol.appendChild(sidebarHeading);
  sidebarCol.appendChild(storiesList);

  // Row 3: CTA button
  if (rows[3]) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'trending-story-cta';
    const cells = [...rows[3].children];
    if (cells[0]) {
      [...cells[0].children].forEach((child) => {
        ctaWrapper.appendChild(child);
      });
    }
    sidebarCol.appendChild(ctaWrapper);
  }

  // Replace block contents with new structure
  block.textContent = '';
  block.appendChild(featureCol);
  block.appendChild(sidebarCol);
}

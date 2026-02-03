export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // First row is the header with section title
  // Second row is the feature article (large left card)
  // Remaining rows are the smaller featured articles
  // Last row can be the CTA

  if (rows.length < 2) return;

  // Create main wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'more-articles-wrapper';

  // Left column - Feature story
  const featureColumn = document.createElement('div');
  featureColumn.className = 'more-articles-feature';

  // Right column - Trending stories list
  const trendingColumn = document.createElement('div');
  trendingColumn.className = 'more-articles-trending';

  let featureProcessed = false;
  let ctaRow = null;
  const trendingArticles = [];

  rows.forEach((row, index) => {
    const cols = [...row.children];

    // Check if this is a CTA row (contains only a link/button)
    const links = row.querySelectorAll('a');
    const hasOnlyLink = cols.length === 1 && links.length === 1 && !row.querySelector('picture');

    if (hasOnlyLink) {
      ctaRow = row;
      return;
    }

    // Check if this row has an image
    const picture = row.querySelector('picture');
    const hasImage = !!picture;

    if (!featureProcessed && hasImage) {
      // This is the feature article
      featureProcessed = true;

      // Create feature article structure
      const article = document.createElement('article');
      article.className = 'feature-article';

      // Add section label if present (first row might be header)
      const sectionLabel = document.createElement('h2');
      sectionLabel.className = 'section-label';
      sectionLabel.textContent = 'Trending story';
      article.appendChild(sectionLabel);

      // Image wrapper
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'feature-image';
      if (picture) {
        const link = row.querySelector('a');
        if (link) {
          const imageLink = document.createElement('a');
          imageLink.href = link.href;
          imageLink.setAttribute('aria-label', link.textContent || 'Read more');
          imageLink.appendChild(picture.cloneNode(true));
          imageWrapper.appendChild(imageLink);
        } else {
          imageWrapper.appendChild(picture.cloneNode(true));
        }
      }
      article.appendChild(imageWrapper);

      // Content
      const content = document.createElement('div');
      content.className = 'feature-content';

      // Get title from heading or first link text
      const heading = row.querySelector('h2, h3, h4');
      const titleLink = row.querySelector('a');
      if (heading || titleLink) {
        const title = document.createElement('p');
        title.className = 'feature-title';
        const titleAnchor = document.createElement('a');
        titleAnchor.href = titleLink ? titleLink.href : '#';
        titleAnchor.textContent = heading ? heading.textContent : titleLink.textContent;
        title.appendChild(titleAnchor);
        content.appendChild(title);
      }

      // Category link
      const categoryLinks = [...row.querySelectorAll('a')];
      const categoryLink = categoryLinks.length > 1 ? categoryLinks[categoryLinks.length - 1] : null;
      if (categoryLink && categoryLink !== titleLink) {
        const category = document.createElement('span');
        category.className = 'feature-category';
        const catAnchor = document.createElement('a');
        catAnchor.href = categoryLink.href;
        catAnchor.textContent = categoryLink.textContent;
        category.appendChild(catAnchor);
        content.appendChild(category);
      }

      article.appendChild(content);
      featureColumn.appendChild(article);
    } else if (hasImage) {
      // This is a trending article
      trendingArticles.push(row);
    }
  });

  // Build trending section
  const trendingHeader = document.createElement('h2');
  trendingHeader.className = 'section-label';
  trendingHeader.textContent = 'Featured articles';
  trendingColumn.appendChild(trendingHeader);

  const storyList = document.createElement('div');
  storyList.className = 'story-list';

  trendingArticles.forEach((row) => {
    const article = document.createElement('article');
    article.className = 'trending-article';

    const picture = row.querySelector('picture');
    const links = [...row.querySelectorAll('a')];
    const titleLink = links[0];
    const categoryLink = links.length > 1 ? links[links.length - 1] : null;

    // Image
    if (picture) {
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'trending-image';
      if (titleLink) {
        const imageLink = document.createElement('a');
        imageLink.href = titleLink.href;
        imageLink.setAttribute('aria-label', titleLink.textContent || 'Read more');
        imageLink.appendChild(picture.cloneNode(true));
        imageWrapper.appendChild(imageLink);
      } else {
        imageWrapper.appendChild(picture.cloneNode(true));
      }
      article.appendChild(imageWrapper);
    }

    // Content
    const content = document.createElement('div');
    content.className = 'trending-content';

    if (titleLink) {
      const title = document.createElement('p');
      title.className = 'trending-title';
      const titleAnchor = document.createElement('a');
      titleAnchor.href = titleLink.href;
      titleAnchor.textContent = titleLink.textContent;
      title.appendChild(titleAnchor);
      content.appendChild(title);
    }

    if (categoryLink && categoryLink !== titleLink) {
      const category = document.createElement('span');
      category.className = 'trending-category';
      const catAnchor = document.createElement('a');
      catAnchor.href = categoryLink.href;
      catAnchor.textContent = categoryLink.textContent;
      category.appendChild(catAnchor);
      content.appendChild(category);
    }

    article.appendChild(content);
    storyList.appendChild(article);
  });

  trendingColumn.appendChild(storyList);

  // CTA button
  if (ctaRow) {
    const ctaSection = document.createElement('div');
    ctaSection.className = 'cta-section';
    const ctaLink = ctaRow.querySelector('a');
    if (ctaLink) {
      ctaLink.className = 'cta-button';
      ctaSection.appendChild(ctaLink.cloneNode(true));
    }
    trendingColumn.appendChild(ctaSection);
  }

  wrapper.appendChild(featureColumn);
  wrapper.appendChild(trendingColumn);

  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(wrapper);
}

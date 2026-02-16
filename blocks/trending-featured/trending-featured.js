/**
 * Trending and Featured Content Block
 * Displays a trending story alongside featured articles with CTA
 *
 * Content structure (rows):
 * Row 1: Trending story section title | Featured articles section title
 * Row 2: Trending story image | Featured article 1 image
 * Row 3: Trending story headline link | Featured article 1 headline link
 * Row 4: Trending story category link | Featured article 1 category link
 * Row 5: (empty) | Featured article 2 image
 * Row 6: (empty) | Featured article 2 headline link
 * Row 7: (empty) | Featured article 2 category link
 * Row 8: (empty) | CTA button link
 */

export default function decorate(block) {
  const rows = [...block.children];

  // Extract content from rows
  const trendingTitle = rows[0]?.children[0]?.textContent?.trim() || 'Trending story';
  const featuredTitle = rows[0]?.children[1]?.textContent?.trim() || 'Featured articles';

  const trendingImage = rows[1]?.children[0]?.querySelector('picture, img');
  const trendingHeadline = rows[2]?.children[0];
  const trendingCategory = rows[3]?.children[0];

  const article1Image = rows[1]?.children[1]?.querySelector('picture, img');
  const article1Headline = rows[2]?.children[1];
  const article1Category = rows[3]?.children[1];

  const article2Image = rows[4]?.children[1]?.querySelector('picture, img');
  const article2Headline = rows[5]?.children[1];
  const article2Category = rows[6]?.children[1];

  const ctaLink = rows[7]?.children[1]?.querySelector('a');

  // Build the structured HTML
  block.innerHTML = '';

  // Create trending story section
  const trendingStory = document.createElement('div');
  trendingStory.className = 'trending-story';

  const trendingTitleEl = document.createElement('h2');
  trendingTitleEl.className = 'section-title';
  trendingTitleEl.textContent = trendingTitle;
  trendingStory.appendChild(trendingTitleEl);

  if (trendingImage) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'story-image-wrapper';
    const img = trendingImage.cloneNode(true);
    if (img.tagName === 'IMG') {
      img.className = 'story-image';
    } else {
      const imgEl = img.querySelector('img');
      if (imgEl) imgEl.className = 'story-image';
    }
    imgWrapper.appendChild(img);
    trendingStory.appendChild(imgWrapper);
  }

  if (trendingHeadline) {
    const headlineEl = document.createElement('p');
    headlineEl.className = 'story-headline';
    headlineEl.innerHTML = trendingHeadline.innerHTML;
    trendingStory.appendChild(headlineEl);
  }

  if (trendingCategory) {
    const categoryEl = document.createElement('span');
    categoryEl.className = 'story-category';
    categoryEl.innerHTML = trendingCategory.innerHTML;
    trendingStory.appendChild(categoryEl);
  }

  block.appendChild(trendingStory);

  // Create featured articles section
  const featuredArticles = document.createElement('div');
  featuredArticles.className = 'featured-articles';

  const featuredTitleEl = document.createElement('h2');
  featuredTitleEl.className = 'section-title';
  featuredTitleEl.textContent = featuredTitle;
  featuredArticles.appendChild(featuredTitleEl);

  const articlesList = document.createElement('div');
  articlesList.className = 'articles-list';

  // Article 1
  if (article1Image || article1Headline) {
    const article1 = createArticleCard(article1Image, article1Headline, article1Category);
    articlesList.appendChild(article1);
  }

  // Article 2
  if (article2Image || article2Headline) {
    const article2 = createArticleCard(article2Image, article2Headline, article2Category);
    articlesList.appendChild(article2);
  }

  featuredArticles.appendChild(articlesList);

  // CTA Button
  if (ctaLink) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'cta-wrapper';
    const cta = ctaLink.cloneNode(true);
    cta.className = 'cta-button';
    ctaWrapper.appendChild(cta);
    featuredArticles.appendChild(ctaWrapper);
  }

  block.appendChild(featuredArticles);
}

function createArticleCard(image, headline, category) {
  const article = document.createElement('article');
  article.className = 'featured-article';

  if (image) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'article-image-wrapper';
    const img = image.cloneNode(true);
    if (img.tagName === 'IMG') {
      img.className = 'article-image';
    } else {
      const imgEl = img.querySelector('img');
      if (imgEl) imgEl.className = 'article-image';
    }
    imgWrapper.appendChild(img);
    article.appendChild(imgWrapper);
  }

  const content = document.createElement('div');
  content.className = 'article-content';

  if (headline) {
    const headlineEl = document.createElement('p');
    headlineEl.className = 'article-headline';
    headlineEl.innerHTML = headline.innerHTML;
    content.appendChild(headlineEl);
  }

  if (category) {
    const categoryEl = document.createElement('span');
    categoryEl.className = 'article-category';
    categoryEl.innerHTML = category.innerHTML;
    content.appendChild(categoryEl);
  }

  article.appendChild(content);
  return article;
}

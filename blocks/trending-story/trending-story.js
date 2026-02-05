/**
 * Trending Story Block
 * Migrated from AstraZeneca website
 *
 * Expected structure:
 * - Row 1: Section title | Section title (for featured articles)
 * - Row 2: Featured image | Article 1 image
 * - Row 3: Featured title link | Article 1 title link
 * - Row 4: Featured category tag | Article 1 category tag
 * - Row 5: (empty) | Article 2 image
 * - Row 6: (empty) | Article 2 title link
 * - Row 7: (empty) | Article 2 category tag
 * - Row 8: (empty) | CTA link
 */

export default function decorate(block) {
  const rows = [...block.children];

  // Extract content from rows
  const leftCol = {
    title: '',
    image: null,
    heading: null,
    category: null,
  };

  const rightCol = {
    title: '',
    articles: [],
    cta: null,
  };

  // Process rows - expected structure is 2 columns
  rows.forEach((row, index) => {
    const cols = [...row.children];

    // First column (Featured Story)
    if (cols[0]) {
      const col = cols[0];
      const picture = col.querySelector('picture');
      const link = col.querySelector('a');
      const text = col.textContent.trim();

      if (index === 0 && text) {
        leftCol.title = text;
      } else if (picture) {
        leftCol.image = picture;
      } else if (link && !leftCol.heading) {
        leftCol.heading = link;
      } else if (link && leftCol.heading) {
        leftCol.category = link;
      }
    }

    // Second column (Featured Articles)
    if (cols[1]) {
      const col = cols[1];
      const picture = col.querySelector('picture');
      const link = col.querySelector('a');
      const text = col.textContent.trim();

      if (index === 0 && text) {
        rightCol.title = text;
      } else if (picture) {
        // Start a new article
        rightCol.articles.push({
          image: picture,
          heading: null,
          category: null,
        });
      } else if (link && rightCol.articles.length > 0) {
        const lastArticle = rightCol.articles[rightCol.articles.length - 1];
        if (!lastArticle.heading) {
          lastArticle.heading = link;
        } else if (!lastArticle.category) {
          lastArticle.category = link;
        }
      } else if (link && rightCol.articles.length === 0) {
        // This might be a CTA if no articles yet
        rightCol.cta = link;
      } else if (link) {
        // CTA at the end
        rightCol.cta = link;
      }
    }
  });

  // Check for CTA in last row
  const lastRow = rows[rows.length - 1];
  if (lastRow) {
    const lastCols = [...lastRow.children];
    if (lastCols[1]) {
      const ctaLink = lastCols[1].querySelector('a');
      if (ctaLink && !lastCols[1].querySelector('picture')) {
        rightCol.cta = ctaLink;
      }
    }
  }

  // Clear block and rebuild
  block.innerHTML = '';

  // Create main container
  const container = document.createElement('div');

  // Build Featured Story (Left)
  const featuredStory = document.createElement('article');
  featuredStory.className = 'featured-story';

  if (leftCol.title) {
    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = leftCol.title;
    featuredStory.appendChild(title);
  }

  if (leftCol.image) {
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'featured-image';
    imageWrapper.appendChild(leftCol.image);
    featuredStory.appendChild(imageWrapper);
  }

  if (leftCol.heading) {
    const heading = document.createElement('p');
    heading.className = 'featured-title';
    heading.appendChild(leftCol.heading);
    featuredStory.appendChild(heading);
  }

  if (leftCol.category) {
    const category = document.createElement('span');
    category.className = 'category-tag';
    category.appendChild(leftCol.category);
    featuredStory.appendChild(category);
  }

  container.appendChild(featuredStory);

  // Build Featured Articles (Right)
  const featuredArticles = document.createElement('div');
  featuredArticles.className = 'featured-articles';

  if (rightCol.title) {
    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = rightCol.title;
    featuredArticles.appendChild(title);
  }

  if (rightCol.articles.length > 0) {
    const articlesList = document.createElement('div');
    articlesList.className = 'articles-list';

    rightCol.articles.forEach((article) => {
      const articleCard = document.createElement('article');
      articleCard.className = 'article-card';

      if (article.image) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'article-image';
        imageWrapper.appendChild(article.image);
        articleCard.appendChild(imageWrapper);
      }

      const content = document.createElement('div');
      content.className = 'article-content';

      if (article.heading) {
        const heading = document.createElement('p');
        heading.className = 'article-title';
        heading.appendChild(article.heading);
        content.appendChild(heading);
      }

      if (article.category) {
        const category = document.createElement('span');
        category.className = 'category-tag';
        category.appendChild(article.category);
        content.appendChild(category);
      }

      articleCard.appendChild(content);
      articlesList.appendChild(articleCard);
    });

    featuredArticles.appendChild(articlesList);
  }

  if (rightCol.cta) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'cta-wrapper';
    rightCol.cta.className = 'cta-button';
    ctaWrapper.appendChild(rightCol.cta);
    featuredArticles.appendChild(ctaWrapper);
  }

  container.appendChild(featuredArticles);
  block.appendChild(container);
}

export default function decorate(block) {
  const rows = [...block.children];

  // Clear the block and rebuild structure
  block.innerHTML = '';

  // Create wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'trending-articles-wrapper';

  // First row is the trending story (featured)
  if (rows[0]) {
    const trendingStory = document.createElement('article');
    trendingStory.className = 'trending-story';

    const cols = [...rows[0].children];

    // Add section title
    const sectionTitle = document.createElement('h2');
    sectionTitle.className = 'section-title';
    sectionTitle.textContent = 'Trending story';
    trendingStory.appendChild(sectionTitle);

    // Image column
    if (cols[0]) {
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'trending-story-image';
      const picture = cols[0].querySelector('picture');
      if (picture) {
        imageWrapper.appendChild(picture.cloneNode(true));
      }
      trendingStory.appendChild(imageWrapper);
    }

    // Content column
    if (cols[1]) {
      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'trending-story-content';

      // Get heading and link
      const heading = cols[1].querySelector('h2, h3, p strong, p');
      const link = cols[1].querySelector('a');
      const category = cols[1].querySelectorAll('p')[1] || cols[1].querySelector('p:last-child');

      if (heading) {
        const title = document.createElement('p');
        title.className = 'trending-story-title';
        if (link) {
          const titleLink = document.createElement('a');
          titleLink.href = link.href;
          titleLink.textContent = heading.textContent.trim();
          title.appendChild(titleLink);
        } else {
          title.textContent = heading.textContent.trim();
        }
        contentWrapper.appendChild(title);
      }

      if (category && category !== heading) {
        const categoryEl = document.createElement('span');
        categoryEl.className = 'trending-story-category';
        const categoryLink = category.querySelector('a');
        if (categoryLink) {
          categoryEl.appendChild(categoryLink.cloneNode(true));
        } else {
          categoryEl.textContent = category.textContent.trim();
        }
        contentWrapper.appendChild(categoryEl);
      }

      trendingStory.appendChild(contentWrapper);
    }

    wrapper.appendChild(trendingStory);
  }

  // Featured articles section (remaining rows)
  if (rows.length > 1) {
    const featuredSection = document.createElement('div');
    featuredSection.className = 'featured-articles';

    // Add section title
    const sectionTitle = document.createElement('h2');
    sectionTitle.className = 'section-title';
    sectionTitle.textContent = 'Featured articles';
    featuredSection.appendChild(sectionTitle);

    const articleList = document.createElement('div');
    articleList.className = 'featured-articles-list';

    // Process article rows (skip last row if it's the CTA)
    const articleRows = rows.slice(1);
    let ctaRow = null;

    articleRows.forEach((row, index) => {
      const cols = [...row.children];
      const hasImage = cols[0]?.querySelector('picture');
      const hasOnlyLink = cols.length === 1 && cols[0]?.querySelector('a') && !hasImage;

      // Check if this is the CTA row
      if (hasOnlyLink || (!hasImage && cols[0]?.querySelector('a.button, a strong'))) {
        ctaRow = row;
        return;
      }

      const article = document.createElement('article');
      article.className = 'featured-article';

      // Image
      if (cols[0]) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'featured-article-image';
        const picture = cols[0].querySelector('picture');
        if (picture) {
          const link = cols[1]?.querySelector('a');
          if (link) {
            const imgLink = document.createElement('a');
            imgLink.href = link.href;
            imgLink.appendChild(picture.cloneNode(true));
            imageWrapper.appendChild(imgLink);
          } else {
            imageWrapper.appendChild(picture.cloneNode(true));
          }
        }
        article.appendChild(imageWrapper);
      }

      // Content
      if (cols[1]) {
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'featured-article-content';

        const paragraphs = cols[1].querySelectorAll('p');
        const link = cols[1].querySelector('a');

        if (paragraphs[0] || link) {
          const title = document.createElement('p');
          title.className = 'featured-article-title';
          if (link) {
            const titleLink = document.createElement('a');
            titleLink.href = link.href;
            titleLink.textContent = (paragraphs[0] || link).textContent.trim();
            title.appendChild(titleLink);
          } else {
            title.textContent = paragraphs[0].textContent.trim();
          }
          contentWrapper.appendChild(title);
        }

        if (paragraphs[1]) {
          const category = document.createElement('span');
          category.className = 'featured-article-category';
          const categoryLink = paragraphs[1].querySelector('a');
          if (categoryLink) {
            category.appendChild(categoryLink.cloneNode(true));
          } else {
            category.textContent = paragraphs[1].textContent.trim();
          }
          contentWrapper.appendChild(category);
        }

        article.appendChild(contentWrapper);
      }

      articleList.appendChild(article);
    });

    featuredSection.appendChild(articleList);

    // CTA button
    if (ctaRow) {
      const ctaWrapper = document.createElement('div');
      ctaWrapper.className = 'featured-articles-cta';
      const ctaLink = ctaRow.querySelector('a');
      if (ctaLink) {
        ctaLink.className = 'cta-button';
        ctaWrapper.appendChild(ctaLink.cloneNode(true));
      }
      featuredSection.appendChild(ctaWrapper);
    }

    wrapper.appendChild(featuredSection);
  }

  block.appendChild(wrapper);
}

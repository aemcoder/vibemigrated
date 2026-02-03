export default function decorate(block) {
  const rows = [...block.children];

  // Create wrapper structure
  const wrapper = document.createElement('div');
  wrapper.className = 'content-blocks-wrapper';

  // First row is the featured story
  if (rows.length > 0) {
    const featuredRow = rows[0];
    const featuredStory = document.createElement('article');
    featuredStory.className = 'content-blocks-featured';

    const cols = [...featuredRow.children];

    // First column: title and image
    if (cols[0]) {
      const titleEl = cols[0].querySelector('h2, h3, h4');
      if (titleEl) {
        const titleWrapper = document.createElement('h2');
        titleWrapper.className = 'content-blocks-title';
        titleWrapper.textContent = titleEl.textContent;
        featuredStory.appendChild(titleWrapper);
      }

      const picture = cols[0].querySelector('picture');
      if (picture) {
        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'content-blocks-featured-img';
        imgWrapper.appendChild(picture.cloneNode(true));
        featuredStory.appendChild(imgWrapper);
      }
    }

    // Second column: description and category link
    if (cols[1]) {
      const paragraph = cols[1].querySelector('p');
      if (paragraph) {
        const link = paragraph.querySelector('a');
        const descWrapper = document.createElement('p');
        descWrapper.className = 'content-blocks-description';
        if (link) {
          const descLink = document.createElement('a');
          descLink.href = link.href;
          descLink.textContent = paragraph.textContent.trim();
          descWrapper.appendChild(descLink);
        } else {
          descWrapper.textContent = paragraph.textContent;
        }
        featuredStory.appendChild(descWrapper);
      }

      const categoryLink = cols[1].querySelector('a:last-of-type') || cols[1].querySelectorAll('a')[1];
      if (categoryLink && !categoryLink.closest('p.content-blocks-description')) {
        const allLinks = cols[1].querySelectorAll('a');
        const lastLink = allLinks[allLinks.length - 1];
        if (lastLink) {
          const catSpan = document.createElement('span');
          catSpan.className = 'content-blocks-category';
          const catLink = document.createElement('a');
          catLink.href = lastLink.href;
          catLink.textContent = lastLink.textContent.trim();
          catSpan.appendChild(catLink);
          featuredStory.appendChild(catSpan);
        }
      }
    }

    wrapper.appendChild(featuredStory);
  }

  // Remaining rows are trending/featured articles
  if (rows.length > 1) {
    const trendingSection = document.createElement('div');
    trendingSection.className = 'content-blocks-trending';

    // Section title from second row if it has a heading
    const secondRow = rows[1];
    const sectionTitle = secondRow.querySelector('h2, h3, h4');
    if (sectionTitle) {
      const trendingTitle = document.createElement('h2');
      trendingTitle.className = 'content-blocks-title';
      trendingTitle.textContent = sectionTitle.textContent;
      trendingSection.appendChild(trendingTitle);
    }

    const storyList = document.createElement('div');
    storyList.className = 'content-blocks-story-list';

    // Process article rows (skip first featured row, check if row has image)
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const picture = row.querySelector('picture');

      if (picture) {
        const article = document.createElement('article');
        article.className = 'content-blocks-story';

        // Image
        const imgWrapper = document.createElement('a');
        imgWrapper.className = 'content-blocks-story-img';
        const firstLink = row.querySelector('a');
        if (firstLink) {
          imgWrapper.href = firstLink.href;
        }
        imgWrapper.appendChild(picture.cloneNode(true));
        article.appendChild(imgWrapper);

        // Content
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'content-blocks-story-content';

        const cols = [...row.children];
        if (cols[1]) {
          const paragraph = cols[1].querySelector('p');
          if (paragraph) {
            const link = paragraph.querySelector('a');
            const titleP = document.createElement('p');
            titleP.className = 'content-blocks-story-title';
            if (link) {
              const titleLink = document.createElement('a');
              titleLink.href = link.href;
              titleLink.textContent = link.textContent.trim();
              titleP.appendChild(titleLink);
            } else {
              titleP.textContent = paragraph.textContent;
            }
            contentWrapper.appendChild(titleP);
          }

          // Category link (last link in column)
          const allLinks = cols[1].querySelectorAll('a');
          if (allLinks.length > 1) {
            const lastLink = allLinks[allLinks.length - 1];
            const catSpan = document.createElement('span');
            catSpan.className = 'content-blocks-category';
            const catLink = document.createElement('a');
            catLink.href = lastLink.href;
            catLink.textContent = lastLink.textContent.trim();
            catSpan.appendChild(catLink);
            contentWrapper.appendChild(catSpan);
          }
        }

        article.appendChild(contentWrapper);
        storyList.appendChild(article);
      }
    }

    trendingSection.appendChild(storyList);

    // CTA button (last row without image)
    const lastRow = rows[rows.length - 1];
    if (!lastRow.querySelector('picture')) {
      const ctaLink = lastRow.querySelector('a');
      if (ctaLink) {
        const ctaSection = document.createElement('div');
        ctaSection.className = 'content-blocks-cta';
        const ctaButton = document.createElement('a');
        ctaButton.href = ctaLink.href;
        ctaButton.className = 'content-blocks-button';
        ctaButton.textContent = ctaLink.textContent.trim();
        ctaSection.appendChild(ctaButton);
        trendingSection.appendChild(ctaSection);
      }
    }

    wrapper.appendChild(trendingSection);
  }

  block.textContent = '';
  block.appendChild(wrapper);
}

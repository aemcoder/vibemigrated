export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Create main container
  const container = document.createElement('div');
  container.className = 'featured-stories-container';

  // First row is the main featured story (left column)
  if (rows[0]) {
    const mainStory = document.createElement('article');
    mainStory.className = 'featured-stories-main';

    // Section title
    const sectionTitle = document.createElement('h2');
    sectionTitle.className = 'featured-stories-section-title';
    sectionTitle.textContent = 'Trending story';
    mainStory.appendChild(sectionTitle);

    const mainContent = rows[0];
    const cols = [...mainContent.children];

    // Column 1: Image
    if (cols[0]) {
      const imageWrapper = document.createElement('a');
      imageWrapper.className = 'featured-stories-main-image';
      const picture = cols[0].querySelector('picture');
      const link = cols[1]?.querySelector('a');
      if (link) imageWrapper.href = link.href;
      if (picture) {
        imageWrapper.appendChild(picture.cloneNode(true));
      }
      mainStory.appendChild(imageWrapper);
    }

    // Column 2: Content (title, category)
    if (cols[1]) {
      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'featured-stories-main-content';

      // Get the title (first paragraph with link)
      const paragraphs = cols[1].querySelectorAll('p');
      const firstLink = cols[1].querySelector('a');

      if (paragraphs[0] || firstLink) {
        const title = document.createElement('p');
        title.className = 'featured-stories-main-title';
        const titleLink = document.createElement('a');
        titleLink.href = firstLink ? firstLink.href : '#';
        titleLink.textContent = paragraphs[0] ? paragraphs[0].textContent.trim() : firstLink.textContent;
        title.appendChild(titleLink);
        contentWrapper.appendChild(title);
      }

      // Category link (second paragraph or em content)
      if (paragraphs[1]) {
        const categorySpan = document.createElement('span');
        categorySpan.className = 'featured-stories-category';
        const categoryLink = paragraphs[1].querySelector('a');
        if (categoryLink) {
          const newLink = document.createElement('a');
          newLink.href = categoryLink.href;
          newLink.textContent = categoryLink.textContent.trim();
          categorySpan.appendChild(newLink);
        } else {
          categorySpan.textContent = paragraphs[1].textContent.trim();
        }
        contentWrapper.appendChild(categorySpan);
      }

      mainStory.appendChild(contentWrapper);
    }

    container.appendChild(mainStory);
  }

  // Remaining rows are trending stories (right column)
  if (rows.length > 1) {
    const trendingSection = document.createElement('div');
    trendingSection.className = 'featured-stories-trending';

    // Section title
    const trendingTitle = document.createElement('h2');
    trendingTitle.className = 'featured-stories-section-title';
    trendingTitle.textContent = 'Featured articles';
    trendingSection.appendChild(trendingTitle);

    // Story list
    const storyList = document.createElement('div');
    storyList.className = 'featured-stories-list';

    // Process each trending story row (skip first row which is main story)
    for (let i = 1; i < rows.length; i += 1) {
      const row = rows[i];
      const cols = [...row.children];

      // Check if this is a CTA row (has button class or only one column with button-like content)
      const button = row.querySelector('a.button, .button a, p > a:only-child');
      const hasImage = row.querySelector('picture');

      if (button && !hasImage) {
        // This is the CTA row
        const ctaSection = document.createElement('section');
        ctaSection.className = 'featured-stories-cta';
        const ctaLink = document.createElement('a');
        ctaLink.className = 'button button-primary';
        ctaLink.href = button.href || '#';
        ctaLink.innerHTML = `<span>${button.textContent.trim()}</span>`;
        ctaSection.appendChild(ctaLink);
        trendingSection.appendChild(ctaSection);
        continue;
      }

      // Regular story item with image
      const article = document.createElement('article');
      article.className = 'featured-stories-item';

      // Image column
      if (cols[0]) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'featured-stories-item-image';
        const picture = cols[0].querySelector('picture');
        const link = cols[1]?.querySelector('a') || cols[0].querySelector('a');

        if (picture) {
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

      // Content column
      if (cols[1]) {
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'featured-stories-item-content';

        // Get paragraphs
        const paragraphs = cols[1].querySelectorAll('p');
        const firstLink = cols[1].querySelector('a');

        // Title
        if (paragraphs[0] || firstLink) {
          const title = document.createElement('p');
          title.className = 'featured-stories-item-title';
          const titleLink = document.createElement('a');
          titleLink.href = firstLink ? firstLink.href : '#';
          titleLink.textContent = paragraphs[0] ? paragraphs[0].textContent.trim() : firstLink.textContent;
          title.appendChild(titleLink);
          contentWrapper.appendChild(title);
        }

        // Category
        if (paragraphs[1]) {
          const categorySpan = document.createElement('span');
          categorySpan.className = 'featured-stories-category';
          const categoryLink = paragraphs[1].querySelector('a');
          if (categoryLink) {
            const newLink = document.createElement('a');
            newLink.href = categoryLink.href;
            newLink.textContent = categoryLink.textContent.trim();
            categorySpan.appendChild(newLink);
          } else {
            categorySpan.textContent = paragraphs[1].textContent.trim();
          }
          contentWrapper.appendChild(categorySpan);
        }

        article.appendChild(contentWrapper);
      }

      storyList.appendChild(article);
    }

    trendingSection.insertBefore(storyList, trendingSection.querySelector('.featured-stories-cta'));
    container.appendChild(trendingSection);
  }

  // Clear block and append new structure
  block.textContent = '';
  block.appendChild(container);
}

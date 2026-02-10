export default function decorate(block) {
  const rows = [...block.children];

  // Create wrapper structure - two columns: featured (left) and cards (right)
  const wrapper = document.createElement('div');
  wrapper.className = 'article-grid-wrapper';

  // Left column - Featured story
  const featuredSection = document.createElement('div');
  featuredSection.className = 'article-grid-featured';

  // Right column - Cards list
  const cardsSection = document.createElement('div');
  cardsSection.className = 'article-grid-cards';

  let ctaRow = null;

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const textContent = row.textContent.trim().toLowerCase();

    // Check if this is a CTA row
    if (textContent.includes('keep up') || textContent.includes('latest news')) {
      ctaRow = row;
      return;
    }

    // First row is featured story
    if (index === 0) {
      // Add section title
      const sectionTitle = document.createElement('h2');
      sectionTitle.className = 'article-grid-section-title';
      sectionTitle.textContent = 'Trending story';
      featuredSection.appendChild(sectionTitle);

      // Create featured article
      const article = document.createElement('article');
      article.className = 'article-grid-article';

      // Image column
      const imageCol = cols[0];
      const img = imageCol?.querySelector('img, picture');
      if (img) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'article-grid-image';
        const picture = img.closest('picture') || img;
        imageWrapper.appendChild(picture.cloneNode(true));
        article.appendChild(imageWrapper);
      }

      // Content column
      const contentCol = cols[1];
      if (contentCol) {
        const content = document.createElement('div');
        content.className = 'article-grid-content';

        // Get title link
        const links = contentCol.querySelectorAll('a');
        const titleLink = links[0];
        if (titleLink) {
          const titleWrapper = document.createElement('p');
          titleWrapper.className = 'article-grid-title';
          const link = document.createElement('a');
          link.href = titleLink.href;
          link.textContent = titleLink.textContent.trim();
          titleWrapper.appendChild(link);
          content.appendChild(titleWrapper);
        }

        // Get category link (last link)
        if (links.length > 1) {
          const categoryLink = links[links.length - 1];
          const category = document.createElement('span');
          category.className = 'article-grid-category';
          const catLink = document.createElement('a');
          catLink.href = categoryLink.href;
          catLink.textContent = categoryLink.textContent.trim();
          category.appendChild(catLink);
          content.appendChild(category);
        }

        article.appendChild(content);
      }

      featuredSection.appendChild(article);
    } else {
      // Add section title for cards column (only once)
      if (!cardsSection.querySelector('.article-grid-section-title')) {
        const sectionTitle = document.createElement('h2');
        sectionTitle.className = 'article-grid-section-title';
        sectionTitle.textContent = 'Featured articles';
        cardsSection.appendChild(sectionTitle);

        // Create cards list container
        const cardsList = document.createElement('div');
        cardsList.className = 'article-grid-cards-list';
        cardsSection.appendChild(cardsList);
      }

      // Create card
      const cardsList = cardsSection.querySelector('.article-grid-cards-list');
      const article = document.createElement('article');
      article.className = 'article-grid-card';

      // Image column
      const imageCol = cols[0];
      const img = imageCol?.querySelector('img, picture');
      if (img) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'article-grid-image';
        const picture = img.closest('picture') || img;
        imageWrapper.appendChild(picture.cloneNode(true));
        article.appendChild(imageWrapper);
      }

      // Content column
      const contentCol = cols[1];
      if (contentCol) {
        const content = document.createElement('div');
        content.className = 'article-grid-content';

        // Get title link
        const links = contentCol.querySelectorAll('a');
        const titleLink = links[0];
        if (titleLink) {
          const titleWrapper = document.createElement('p');
          titleWrapper.className = 'article-grid-title';
          const link = document.createElement('a');
          link.href = titleLink.href;
          link.textContent = titleLink.textContent.trim();
          titleWrapper.appendChild(link);
          content.appendChild(titleWrapper);
        }

        // Get category link (last link)
        if (links.length > 1) {
          const categoryLink = links[links.length - 1];
          const category = document.createElement('span');
          category.className = 'article-grid-category';
          const catLink = document.createElement('a');
          catLink.href = categoryLink.href;
          catLink.textContent = categoryLink.textContent.trim();
          category.appendChild(catLink);
          content.appendChild(category);
        }

        article.appendChild(content);
      }

      cardsList.appendChild(article);
    }
  });

  // Add CTA button to cards section
  if (ctaRow) {
    const link = ctaRow.querySelector('a');
    if (link) {
      const ctaSection = document.createElement('div');
      ctaSection.className = 'article-grid-cta';
      const ctaButton = document.createElement('a');
      ctaButton.className = 'button article-grid-button';
      ctaButton.href = link.href;
      ctaButton.textContent = link.textContent.trim();
      ctaSection.appendChild(ctaButton);
      cardsSection.appendChild(ctaSection);
    }
  }

  // Build final structure
  wrapper.appendChild(featuredSection);
  wrapper.appendChild(cardsSection);

  block.textContent = '';
  block.appendChild(wrapper);
}

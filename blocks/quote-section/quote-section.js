export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Clear the block and rebuild structure
  block.innerHTML = '';

  // Create wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'quote-section-wrapper';

  // Create feature story container (left side)
  const featureStory = document.createElement('article');
  featureStory.className = 'quote-section-feature';

  // Create trending stories container (right side)
  const trendingSection = document.createElement('div');
  trendingSection.className = 'quote-section-trending';

  // Process rows
  rows.forEach((row, index) => {
    const cols = [...row.children];

    if (index === 0) {
      // First row is the feature story header
      const header = document.createElement('h2');
      header.className = 'quote-section-title';
      header.textContent = cols[0]?.textContent?.trim() || 'Trending story';
      featureStory.appendChild(header);
    } else if (index === 1) {
      // Second row is the feature story content (image, title, category)
      const imgCol = cols[0];
      const textCol = cols[1];

      // Feature image
      const picture = imgCol?.querySelector('picture');
      if (picture) {
        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'quote-section-feature-img';
        imgWrapper.appendChild(picture.cloneNode(true));
        featureStory.appendChild(imgWrapper);
      }

      // Feature text content
      if (textCol) {
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'quote-section-feature-content';

        const title = textCol.querySelector('p, h3');
        if (title) {
          const titleLink = title.querySelector('a') || title;
          const p = document.createElement('p');
          p.className = 'quote-section-feature-headline';
          if (titleLink.href) {
            const a = document.createElement('a');
            a.href = titleLink.href;
            a.textContent = titleLink.textContent?.trim();
            p.appendChild(a);
          } else {
            p.textContent = titleLink.textContent?.trim();
          }
          contentWrapper.appendChild(p);
        }

        // Category link
        const links = textCol.querySelectorAll('a');
        const categoryLink = links.length > 1 ? links[links.length - 1] : null;
        if (categoryLink) {
          const span = document.createElement('span');
          span.className = 'quote-section-category';
          const a = document.createElement('a');
          a.href = categoryLink.href;
          a.textContent = categoryLink.textContent?.trim();
          span.appendChild(a);
          contentWrapper.appendChild(span);
        }

        featureStory.appendChild(contentWrapper);
      }
    } else if (index === 2) {
      // Third row is trending stories header
      const header = document.createElement('h2');
      header.className = 'quote-section-title';
      header.textContent = cols[0]?.textContent?.trim() || 'Featured articles';
      trendingSection.appendChild(header);
    } else if (index >= 3 && index <= 4) {
      // Rows 3-4 are trending story cards
      const imgCol = cols[0];
      const textCol = cols[1];

      const card = document.createElement('article');
      card.className = 'quote-section-card';

      // Card image
      const picture = imgCol?.querySelector('picture');
      if (picture) {
        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'quote-section-card-img';
        imgWrapper.appendChild(picture.cloneNode(true));
        card.appendChild(imgWrapper);
      }

      // Card content
      const cardContent = document.createElement('div');
      cardContent.className = 'quote-section-card-content';

      if (textCol) {
        const title = textCol.querySelector('p, h3');
        if (title) {
          const titleLink = title.querySelector('a') || title;
          const p = document.createElement('p');
          p.className = 'quote-section-card-headline';
          if (titleLink.href) {
            const a = document.createElement('a');
            a.href = titleLink.href;
            a.textContent = titleLink.textContent?.trim();
            p.appendChild(a);
          } else {
            p.textContent = titleLink.textContent?.trim();
          }
          cardContent.appendChild(p);
        }

        // Category link
        const links = textCol.querySelectorAll('a');
        const categoryLink = links.length > 1 ? links[links.length - 1] : null;
        if (categoryLink) {
          const span = document.createElement('span');
          span.className = 'quote-section-category';
          const a = document.createElement('a');
          a.href = categoryLink.href;
          a.textContent = categoryLink.textContent?.trim();
          span.appendChild(a);
          cardContent.appendChild(span);
        }
      }

      card.appendChild(cardContent);
      trendingSection.appendChild(card);
    } else if (index === 5) {
      // Last row is CTA button
      const ctaLink = cols[0]?.querySelector('a');
      if (ctaLink) {
        const ctaWrapper = document.createElement('div');
        ctaWrapper.className = 'quote-section-cta';
        const a = document.createElement('a');
        a.href = ctaLink.href;
        a.className = 'quote-section-button';
        a.textContent = ctaLink.textContent?.trim();
        ctaWrapper.appendChild(a);
        trendingSection.appendChild(ctaWrapper);
      }
    }
  });

  wrapper.appendChild(featureStory);
  wrapper.appendChild(trendingSection);
  block.appendChild(wrapper);
}

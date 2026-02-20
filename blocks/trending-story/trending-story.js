export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column layout wrapper
  const layout = document.createElement('div');
  layout.classList.add('trending-story-layout');

  // Left column: Featured story
  const featuredCol = document.createElement('div');
  featuredCol.classList.add('trending-story-featured');

  const featuredHeading = document.createElement('h2');
  featuredHeading.classList.add('trending-story-section-heading');
  featuredHeading.textContent = 'Trending story';
  featuredCol.appendChild(featuredHeading);

  // Right column: Articles + CTA
  const articlesCol = document.createElement('div');
  articlesCol.classList.add('trending-story-sidebar');

  const articlesHeading = document.createElement('h2');
  articlesHeading.classList.add('trending-story-section-heading');
  articlesHeading.textContent = 'Featured articles';
  articlesCol.appendChild(articlesHeading);

  const articlesList = document.createElement('div');
  articlesList.classList.add('trending-story-list');

  rows.forEach((row, index) => {
    const cols = [...row.children];
    if (index === 0) {
      // Featured story (large card)
      row.classList.add('trending-story-feature-card');
      // Wrap image in a link if there's a title link
      const textCol = cols[1];
      if (textCol) {
        const titleHeading = textCol.querySelector('h2');
        if (titleHeading) {
          titleHeading.classList.add('trending-story-title');
        }
        // Style category links
        const paragraphs = textCol.querySelectorAll('p');
        paragraphs.forEach((p) => {
          const link = p.querySelector('a');
          if (link) {
            p.classList.add('trending-story-category');
          }
        });
      }
      featuredCol.appendChild(row);
    } else if (cols.length === 1 && cols[0].querySelector('a') && !cols[0].querySelector('picture')) {
      // CTA row (single column, link only, no image)
      row.classList.add('trending-story-cta');
      const link = row.querySelector('a');
      if (link) {
        link.classList.add('trending-story-cta-button');
        // Add arrow
        const arrow = document.createElement('span');
        arrow.classList.add('trending-story-arrow');
        arrow.textContent = '\u203A';
        link.appendChild(arrow);
      }
      articlesCol.appendChild(row);
    } else {
      // Trending article card (horizontal layout)
      row.classList.add('trending-story-article-card');
      const textCol2 = cols[1];
      if (textCol2) {
        const titleHeading = textCol2.querySelector('h2');
        if (titleHeading) {
          titleHeading.classList.add('trending-story-article-title');
        }
        const paragraphs = textCol2.querySelectorAll('p');
        paragraphs.forEach((p) => {
          const link = p.querySelector('a');
          if (link) {
            p.classList.add('trending-story-category');
          }
        });
      }
      articlesList.appendChild(row);
    }
  });

  articlesCol.insertBefore(articlesList, articlesCol.querySelector('.trending-story-cta'));

  block.textContent = '';
  layout.appendChild(featuredCol);
  layout.appendChild(articlesCol);
  block.appendChild(layout);
}

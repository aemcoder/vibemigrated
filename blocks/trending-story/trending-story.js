export default function decorate(block) {
  const rows = [...block.children];

  // Row 0: Featured story (becomes left column)
  const featured = rows[0];
  featured.classList.add('trending-story-featured');

  // Create right column container for articles
  const articlesSection = document.createElement('div');
  articlesSection.classList.add('trending-story-articles');

  // Rows 1+ go into the right column
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const hasImage = row.querySelector('img');
    const h2 = row.querySelector('h2');

    if (h2 && !hasImage) {
      // Heading-only row (e.g. "Featured articles")
      row.classList.add('trending-story-articles-heading');
    } else if (hasImage) {
      // Article card with image + text
      row.classList.add('trending-story-article-card');
    } else {
      // CTA row — no image, no heading — must be the button
      row.classList.add('trending-story-cta');
      const link = row.querySelector('a');
      if (link) {
        link.classList.add('trending-story-cta-button');
        // Add arrow indicator
        const arrow = document.createElement('span');
        arrow.classList.add('trending-story-cta-arrow');
        arrow.textContent = '\u203A';
        link.append(arrow);
      }
    }
    articlesSection.append(row);
  }

  // Restructure block into 2-column layout
  block.textContent = '';
  block.append(featured);
  block.append(articlesSection);
}

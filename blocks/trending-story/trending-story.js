export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Row 1: Featured/trending story (single column with h2 + image + title + category)
  const featured = rows[0];
  featured.classList.add('trending-story-featured');

  // Find the category link in the featured story (last <p> with a link)
  const featuredParagraphs = featured.querySelectorAll('p');
  if (featuredParagraphs.length > 0) {
    const lastP = featuredParagraphs[featuredParagraphs.length - 1];
    lastP.classList.add('category-link');
  }

  // Create sidebar wrapper for everything after the featured story
  const sidebar = document.createElement('div');
  sidebar.classList.add('trending-story-sidebar');

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const hasImage = row.querySelector('picture');
    const hasH2 = row.querySelector('h2');

    if (hasH2 && !hasImage) {
      // This is the "Featured articles" heading row
      row.classList.add('trending-story-section-heading');
    } else if (hasImage) {
      // Article card row (image | text)
      row.classList.add('trending-story-article');
      // Mark category link in articles
      const articleParagraphs = row.querySelectorAll(':scope > div:last-child p');
      if (articleParagraphs.length > 0) {
        const lastP = articleParagraphs[articleParagraphs.length - 1];
        lastP.classList.add('category-link');
      }
    } else {
      // CTA row
      row.classList.add('trending-story-cta');
    }

    sidebar.appendChild(row);
  }

  block.appendChild(sidebar);
}

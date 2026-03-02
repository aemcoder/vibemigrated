export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row = trending story (left column)
  const trendingRow = rows[0];
  trendingRow.classList.add('featured-story-trending');

  // Remaining rows = featured article cards (right column)
  const articlesWrapper = document.createElement('div');
  articlesWrapper.classList.add('featured-story-articles');

  // The second row contains the "Featured articles" heading
  const articlesHeadingRow = rows[1];
  const headingEl = articlesHeadingRow.querySelector('h2, h3');
  if (headingEl) {
    articlesWrapper.appendChild(headingEl);
  }

  // Rows 2+ are article cards
  const cardsList = document.createElement('div');
  cardsList.classList.add('featured-story-cards');

  for (let i = 2; i < rows.length; i++) {
    const row = rows[i];
    // Check if this row is the CTA row (contains a button/link but no image)
    const hasImage = row.querySelector('img, picture');
    const link = row.querySelector('a');

    if (!hasImage && link) {
      // This is the CTA row
      const ctaWrapper = document.createElement('div');
      ctaWrapper.classList.add('featured-story-cta');
      // Style the link as a button
      link.classList.add('featured-story-button');
      // Add arrow
      const arrow = document.createElement('span');
      arrow.classList.add('featured-story-arrow');
      arrow.textContent = '\u203A';
      link.appendChild(arrow);
      ctaWrapper.appendChild(link);
      articlesWrapper.appendChild(ctaWrapper);
    } else {
      // This is an article card
      row.classList.add('featured-story-card');
      // Structure: first div = image, second div = text content
      const cols = [...row.children];
      if (cols.length >= 2) {
        cols[0].classList.add('featured-story-card-image');
        cols[1].classList.add('featured-story-card-content');
      }
      cardsList.appendChild(row);
    }
  }

  articlesWrapper.insertBefore(cardsList, articlesWrapper.querySelector('.featured-story-cta'));

  // Remove old rows (except trending)
  while (block.children.length > 1) {
    block.removeChild(block.lastChild);
  }

  // Add the articles wrapper
  block.appendChild(articlesWrapper);

  // Mark accent/category links
  block.querySelectorAll('a').forEach((a) => {
    const parent = a.closest('p, span, div');
    if (parent) {
      const text = a.textContent.trim().toLowerCase();
      // Category links are short labels like "Articles", "Disease understanding"
      if (text.length < 40 && !a.querySelector('img, picture') && !a.classList.contains('featured-story-button')) {
        // Check if this is a standalone category link (not the article title)
        const siblingLinks = parent.querySelectorAll('a');
        if (siblingLinks.length === 1 && !parent.querySelector('img, picture')) {
          const prevSibling = parent.previousElementSibling;
          if (prevSibling && (prevSibling.querySelector('a') || prevSibling.tagName.match(/^(P|H[1-6])$/))) {
            a.classList.add('accent-link');
          }
        }
      }
    }
  });
}

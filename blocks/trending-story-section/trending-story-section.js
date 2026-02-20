export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the featured/trending story (left column)
  const featured = rows[0];
  featured.classList.add('trending-story-section-featured');

  // Create right-side column container
  const sidebar = document.createElement('div');
  sidebar.classList.add('trending-story-section-sidebar');

  // Articles are middle rows (index 1 to length-2)
  const articleRows = rows.slice(1, rows.length - 1);
  const articleList = document.createElement('div');
  articleList.classList.add('trending-story-section-articles');

  articleRows.forEach((row, index) => {
    row.classList.add('trending-story-section-article');
    // First article row contains the "Featured articles" heading — extract it
    if (index === 0) {
      const heading = row.querySelector('h2');
      if (heading) {
        heading.classList.add('trending-story-section-sidebar-title');
        sidebar.append(heading);
      }
    }
    articleList.append(row);
  });

  sidebar.append(articleList);

  // Last row is the CTA button
  if (rows.length > 2) {
    const ctaRow = rows[rows.length - 1];
    ctaRow.classList.add('trending-story-section-cta');
    sidebar.append(ctaRow);
  }

  // Mark category paragraphs
  block.querySelectorAll('p.category').forEach((p) => {
    p.classList.add('trending-story-section-category');
  });

  // Rebuild block with two-column layout
  block.textContent = '';
  block.append(featured, sidebar);
}

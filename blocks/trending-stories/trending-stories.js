export default function decorate(block) {
  // Get all rows
  const rows = [...block.children];
  if (rows.length < 2) return;

  // Row 0: Featured/trending story (left panel)
  // Row 1: First featured article (has h2 "Featured articles")
  // Row 2: Second featured article
  // Row 3: CTA button

  // Create left panel (trending story)
  const leftPanel = document.createElement('div');
  leftPanel.classList.add('trending-stories-feature');

  const featureRow = rows[0];
  const featureContent = featureRow.querySelector(':scope > div');
  if (featureContent) {
    leftPanel.append(...featureContent.children);
  }

  // Create right panel (featured articles + CTA)
  const rightPanel = document.createElement('div');
  rightPanel.classList.add('trending-stories-articles');

  // Extract heading from row 1
  const articlesRow = rows[1];
  const articlesContent = articlesRow.querySelector(':scope > div');
  const articlesHeading = articlesContent?.querySelector('h2');
  if (articlesHeading) {
    rightPanel.append(articlesHeading);
  }

  // Create articles list container
  const articlesList = document.createElement('div');
  articlesList.classList.add('trending-stories-list');

  // Helper: build a card with picture on left, text on right
  function buildCard(contentEl) {
    const card = document.createElement('article');
    card.classList.add('trending-stories-card');

    const picture = contentEl.querySelector('picture');
    if (picture) {
      const picWrapper = document.createElement('div');
      picWrapper.classList.add('trending-stories-card-image');
      picWrapper.append(picture);
      card.append(picWrapper);
    }

    // Wrap remaining text content (h3, p) in a div
    const textWrapper = document.createElement('div');
    textWrapper.classList.add('trending-stories-card-text');
    textWrapper.append(...contentEl.children);
    card.append(textWrapper);

    return card;
  }

  // Article 1 (remaining content from row 1 after h2 extracted)
  if (articlesContent) {
    articlesList.append(buildCard(articlesContent));
  }

  // Article 2 (row 2)
  if (rows[2]) {
    const article2Content = rows[2].querySelector(':scope > div');
    if (article2Content) {
      articlesList.append(buildCard(article2Content));
    }
  }

  rightPanel.append(articlesList);

  // CTA button (row 3)
  if (rows[3]) {
    const ctaContent = rows[3].querySelector(':scope > div');
    const ctaWrapper = document.createElement('div');
    ctaWrapper.classList.add('trending-stories-cta');
    if (ctaContent) {
      ctaWrapper.append(...ctaContent.children);
    }
    rightPanel.append(ctaWrapper);
  }

  // Clear block and assemble
  block.textContent = '';
  block.append(leftPanel, rightPanel);
}

export default function decorate(block) {
  const rows = [...block.children];

  // Create two-panel layout
  const leftPanel = document.createElement('div');
  leftPanel.classList.add('trending-stories-featured');

  const rightPanel = document.createElement('div');
  rightPanel.classList.add('trending-stories-articles');

  // Row 0: Featured story (single column with h2, image, title, category)
  if (rows[0]) {
    const featured = rows[0];
    featured.classList.add('trending-stories-featured-item');
    leftPanel.appendChild(featured);
  }

  // Row 1: First article (image | h2 "Featured articles" + title + link)
  if (rows[1]) {
    const heading = rows[1].querySelector('h2');
    if (heading) {
      heading.classList.add('trending-stories-section-heading');
      rightPanel.appendChild(heading);
    }
    rows[1].classList.add('trending-stories-article-item');
    rightPanel.appendChild(rows[1]);
  }

  // Row 2: Second article (image | title + link)
  if (rows[2]) {
    rows[2].classList.add('trending-stories-article-item');
    rightPanel.appendChild(rows[2]);
  }

  // Row 3: CTA button
  if (rows[3]) {
    rows[3].classList.add('trending-stories-cta');
    const link = rows[3].querySelector('a');
    if (link) {
      link.classList.add('trending-stories-cta-button');
    }
    rightPanel.appendChild(rows[3]);
  }

  block.textContent = '';
  block.appendChild(leftPanel);
  block.appendChild(rightPanel);
}

export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'trending-story-wrapper';

  const leftCol = document.createElement('div');
  leftCol.className = 'trending-story-featured';

  const rightCol = document.createElement('div');
  rightCol.className = 'trending-story-articles';

  rows.forEach((row, index) => {
    const cols = [...row.children];

    if (index === 0) {
      // Row 0: Featured story — single column with image, title, category
      row.classList.add('trending-story-featured-item');
      const col = cols[0];
      if (col) {
        const h2 = col.querySelector('h2');
        if (h2) h2.classList.add('trending-story-section-title');

        const picture = col.querySelector('picture');
        if (picture) picture.parentElement.classList.add('trending-story-featured-img');

        const paragraphs = col.querySelectorAll('p');
        paragraphs.forEach((p, pi) => {
          if (pi === 0) p.classList.add('trending-story-article-title');
          if (pi === 1) p.classList.add('trending-story-category');
        });
      }
      leftCol.appendChild(row);
    } else if (index === 1) {
      // Row 1: "Featured articles" heading
      row.classList.add('trending-story-articles-heading');
      const h2 = row.querySelector('h2');
      if (h2) h2.classList.add('trending-story-section-title');
      rightCol.appendChild(row);
    } else if (index === 2 || index === 3) {
      // Rows 2-3: Article cards (image | text)
      row.classList.add('trending-story-article-card');
      if (cols[0]) cols[0].classList.add('trending-story-card-image');
      if (cols[1]) {
        cols[1].classList.add('trending-story-card-content');
        const paragraphs = cols[1].querySelectorAll('p');
        paragraphs.forEach((p, pi) => {
          if (pi === 0) p.classList.add('trending-story-article-title');
          if (pi === 1) p.classList.add('trending-story-category');
        });
      }
      rightCol.appendChild(row);
    } else if (index === 4) {
      // Row 4: CTA button
      row.classList.add('trending-story-cta');
      const link = row.querySelector('a');
      if (link) {
        link.classList.add('trending-story-cta-button');
      }
      rightCol.appendChild(row);
    }
  });

  wrapper.appendChild(leftCol);
  wrapper.appendChild(rightCol);
  block.textContent = '';
  block.appendChild(wrapper);
}

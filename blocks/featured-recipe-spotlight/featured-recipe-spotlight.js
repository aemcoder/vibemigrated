export default function decorate(block) {
  const rows = [...block.children];

  // Create two-column layout: featured (left) + condensed stack (right)
  const featuredCol = document.createElement('div');
  featuredCol.className = 'featured-recipe-spotlight-featured';

  const condensedCol = document.createElement('div');
  condensedCol.className = 'featured-recipe-spotlight-condensed';

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const imageCol = cols[0];
    const contentCol = cols[1];

    // Add semantic classes to columns
    if (imageCol) {
      imageCol.className = 'featured-recipe-spotlight-card-image';
    }
    if (contentCol) {
      contentCol.className = 'featured-recipe-spotlight-card-content';

      // Classify paragraphs by type
      const paragraphs = [...contentCol.querySelectorAll(':scope > p')];
      paragraphs.forEach((p) => {
        if (p.querySelector('img')) {
          p.classList.add('featured-recipe-spotlight-meta');
        }
        if (p.querySelector('em')) {
          p.classList.add('featured-recipe-spotlight-eyebrow');
        }
        if (p.querySelector('strong')) {
          p.classList.add('featured-recipe-spotlight-cta');
        }
      });

      // Wrap adjacent meta items in a row container
      const metaItems = [...contentCol.querySelectorAll('.featured-recipe-spotlight-meta')];
      if (metaItems.length >= 2) {
        const metaRow = document.createElement('div');
        metaRow.className = 'featured-recipe-spotlight-meta-row';
        metaItems[0].parentNode.insertBefore(metaRow, metaItems[0]);
        metaItems.forEach((m) => metaRow.appendChild(m));
      }
    }

    if (index === 0) {
      row.className = 'featured-recipe-spotlight-card featured-recipe-spotlight-card-main';
      featuredCol.appendChild(row);
    } else {
      row.className = 'featured-recipe-spotlight-card featured-recipe-spotlight-card-small';
      condensedCol.appendChild(row);
    }
  });

  // Replace block contents with new 2-column structure
  block.textContent = '';
  block.appendChild(featuredCol);
  block.appendChild(condensedCol);
}

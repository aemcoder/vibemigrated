export default async function decorate(block) {
  const rows = [...block.children];

  // Row 0: section label
  // Row 1+: story cards (first is featured, rest are side)
  const labelRow = rows[0];
  const cardRows = rows.slice(1);

  // Build section label
  const labelText = labelRow?.textContent?.trim() || 'Trending story';
  const labelEl = document.createElement('div');
  labelEl.className = 'section-label';
  labelEl.textContent = labelText;

  // Build stories grid
  const grid = document.createElement('div');
  grid.className = 'stories-grid';

  cardRows.forEach((row, index) => {
    const cells = [...row.children];
    const imageCell = cells[0];
    const contentCell = cells[1];

    // Extract image
    const img = imageCell?.querySelector('img') || imageCell?.querySelector('picture');
    const picture = imageCell?.querySelector('picture') || null;

    // Extract content
    const titleEl = contentCell?.querySelector('h3, h2, h4');
    const linkEl = contentCell?.querySelector('a');
    // Tag is the last <p> that doesn't contain a link
    const paragraphs = contentCell ? [...contentCell.querySelectorAll('p')] : [];
    const tagP = paragraphs.find((p) => !p.querySelector('a') && p.textContent.trim());
    const tagText = tagP?.textContent?.trim() || '';

    const href = linkEl?.getAttribute('href') || '#';

    // Build card
    const card = document.createElement('a');
    card.className = `story-card ${index === 0 ? 'card-featured' : 'card-side'}`;
    card.href = href;

    // Image
    if (picture) {
      card.appendChild(picture.cloneNode(true));
    } else if (img) {
      const clonedImg = img.cloneNode(true);
      card.appendChild(clonedImg);
    }

    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';
    card.appendChild(overlay);

    // Content area
    const content = document.createElement('div');
    content.className = 'card-content';

    if (tagText) {
      const tag = document.createElement('span');
      tag.className = 'card-tag';
      tag.textContent = tagText;
      content.appendChild(tag);
    }

    if (titleEl) {
      const title = document.createElement('h3');
      title.className = 'card-title';
      title.textContent = titleEl.textContent;
      content.appendChild(title);
    }

    card.appendChild(content);
    grid.appendChild(card);
  });

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(labelEl);
  block.appendChild(grid);
}

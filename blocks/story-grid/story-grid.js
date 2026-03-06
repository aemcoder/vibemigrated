/**
 * Story Grid Block
 * Transforms EDS content rows into a visual homepage grid
 * with mixed card types: quote, image, stat, and divider.
 *
 * Content model per row:
 *   Cell 1: <img> (background image) — or empty for stat/divider cards
 *   Cell 2: Text content (blockquote, paragraphs, links, etc.)
 *
 * Row variants are determined by class modifiers on the outer div wrapper:
 *   - First row with blockquote → wide quote card
 *   - Row with .stat-number → stat card
 *   - Row with only <hr> → divider
 *   - Otherwise → image card (size from data-size attribute or class)
 */
export default async function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const cells = [...row.children];
    const cell1 = cells[0]; // image cell
    const cell2 = cells[1]; // content cell

    // Check if divider row
    if (row.classList.contains('story-grid--divider') || (cell1 && cell1.querySelector('hr'))) {
      row.className = 'story-grid--divider';
      row.innerHTML = '';
      return;
    }

    const img = cell1 ? cell1.querySelector('img') : null;
    const blockquote = cell2 ? cell2.querySelector('blockquote') : null;
    const statNumber = cell2 ? cell2.querySelector('.stat-number') : null;

    // Determine card type
    let cardType = 'image'; // default
    if (blockquote) {
      cardType = 'quote';
    } else if (statNumber || row.classList.contains('story-grid--stat')) {
      cardType = 'stat';
    }

    // Determine size class from existing classes or data attribute
    const sizeClass = row.dataset.size || '';

    // Build the card structure
    const item = document.createElement('div');
    item.className = 'story-grid-item';

    if (cardType === 'quote') {
      // Wide quote card
      row.className = 'story-grid--wide';

      // Background image
      if (img) {
        const bg = document.createElement('div');
        bg.className = 'story-grid-item__bg';
        bg.style.backgroundImage = `url('${img.src}')`;
        item.appendChild(bg);
      }

      // Content overlay with blockquote
      const content = document.createElement('div');
      content.className = 'story-grid-item__content';
      if (cell2) {
        content.innerHTML = cell2.innerHTML;
      }
      item.appendChild(content);
    } else if (cardType === 'stat') {
      // Stat card (navy background, no image)
      row.className = 'story-grid--stat';
      if (sizeClass) row.classList.add(`story-grid--${sizeClass}`);

      const content = document.createElement('div');
      content.className = 'story-grid-item__content';
      if (cell2) {
        content.innerHTML = cell2.innerHTML;
      }
      item.appendChild(content);
    } else {
      // Image card
      row.className = 'story-grid--image';
      if (sizeClass) {
        row.classList.add(`story-grid--${sizeClass}`);
      }

      // Background image div
      if (img) {
        const bg = document.createElement('div');
        bg.className = 'story-grid-item__bg';
        bg.style.backgroundImage = `url('${img.src}')`;
        item.appendChild(bg);
      }

      // CTA content area
      const content = document.createElement('div');
      content.className = 'story-grid-item__content';
      if (cell2) {
        content.innerHTML = cell2.innerHTML;
      }
      item.appendChild(content);
    }

    row.innerHTML = '';
    row.appendChild(item);
  });
}

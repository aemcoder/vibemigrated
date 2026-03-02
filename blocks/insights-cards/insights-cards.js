export default function decorate(block) {
  const rows = [...block.children];

  // Create layout containers
  const featured = document.createElement('div');
  featured.className = 'insights-cards-featured';

  const sidebar = document.createElement('div');
  sidebar.className = 'insights-cards-sidebar';

  rows.forEach((row, index) => {
    const cols = [...row.children];

    // Check if this is a CTA row (no image, just a link/button)
    const hasImage = cols.some((col) => col.querySelector('img'));
    if (!hasImage) {
      row.className = 'insights-cards-cta';
      // Style the CTA link as a button
      const link = row.querySelector('a');
      if (link) {
        link.className = 'insights-cards-button';
      }
      return;
    }

    const imageCol = cols.find((col) => col.querySelector('img'));
    const textCol = cols.find((col) => !col.querySelector('img'));

    if (index === 0) {
      // Featured card: large image on top, text below
      const card = document.createElement('div');
      card.className = 'insights-card featured';
      if (imageCol) {
        imageCol.className = 'insights-card-image';
        card.appendChild(imageCol);
      }
      if (textCol) {
        textCol.className = 'insights-card-text';
        card.appendChild(textCol);
      }
      featured.appendChild(card);
      row.remove();
    } else {
      // Side cards: text left, image right
      const card = document.createElement('div');
      card.className = 'insights-card side';
      if (textCol) {
        textCol.className = 'insights-card-text';
        card.appendChild(textCol);
      }
      if (imageCol) {
        imageCol.className = 'insights-card-image';
        card.appendChild(imageCol);
      }
      sidebar.appendChild(card);
      row.remove();
    }
  });

  // Assemble layout
  const grid = document.createElement('div');
  grid.className = 'insights-cards-grid';
  grid.appendChild(featured);
  grid.appendChild(sidebar);

  // Insert grid at the beginning (before CTA if it exists)
  const cta = block.querySelector('.insights-cards-cta');
  if (cta) {
    block.insertBefore(grid, cta);
  } else {
    block.appendChild(grid);
  }
}

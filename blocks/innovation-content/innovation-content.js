export default function decorate(block) {
  // Extract the rows (cards)
  const rows = [...block.children];

  // Find the heading row (first row with just heading/text, no image)
  // and card rows (rows with images)
  const headerContent = [];
  const cardRows = [];

  rows.forEach((row) => {
    const img = row.querySelector('img, picture');
    const heading = row.querySelector('h1, h2, h3, h4');
    if (!img && heading) {
      headerContent.push(row);
    } else {
      cardRows.push(row);
    }
  });

  // Build header section if we have header content
  if (headerContent.length > 0) {
    const header = document.createElement('div');
    header.className = 'innovation-content-header';
    headerContent.forEach((row) => {
      [...row.children].forEach((col) => {
        [...col.children].forEach((child) => {
          header.appendChild(child.cloneNode(true));
        });
      });
      row.remove();
    });
    block.prepend(header);
  }

  // Wrap card rows in a grid container
  if (cardRows.length > 0) {
    const grid = document.createElement('div');
    grid.className = 'innovation-content-grid';

    cardRows.forEach((row) => {
      row.className = 'innovation-content-card';

      // Structure each card: find image and text containers
      const cols = [...row.children];
      cols.forEach((col) => {
        // If column has a picture/img, mark it as visual
        if (col.querySelector('picture, img')) {
          col.className = 'innovation-content-card-image';
        } else {
          col.className = 'innovation-content-card-body';
        }
      });

      grid.appendChild(row);
    });

    block.appendChild(grid);
  }
}

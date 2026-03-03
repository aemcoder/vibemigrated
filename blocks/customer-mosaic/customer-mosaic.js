export default function decorate(block) {
  // Extract rows from block
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row = title section
  const titleRow = rows[0];
  titleRow.classList.add('customer-mosaic-title');

  // Remaining rows = mosaic content
  // Row structure: row1 = device image (center), rows 2-5 = card columns (2 images each)
  const mosaicWrapper = document.createElement('div');
  mosaicWrapper.classList.add('customer-mosaic-grid');

  // Collect all mosaic rows (everything after title)
  const mosaicRows = rows.slice(1);

  // First mosaic row contains the device (phone) image
  let deviceRow = null;
  const cardColumns = [];

  mosaicRows.forEach((row, index) => {
    const images = row.querySelectorAll('img');
    const cells = [...row.children];

    if (index === 0) {
      // First row: device image is the first cell, remaining are card column 1
      if (cells.length >= 1) {
        // Check if first image is the tall device image
        const firstImg = cells[0]?.querySelector('img');
        if (firstImg) {
          deviceRow = document.createElement('div');
          deviceRow.classList.add('customer-mosaic-device');
          deviceRow.innerHTML = cells[0].innerHTML;
        }
      }
      // Remaining cells in first row are card column 1
      if (cells.length > 1) {
        const col = document.createElement('div');
        col.classList.add('customer-mosaic-column');
        for (let i = 1; i < cells.length; i++) {
          const card = document.createElement('div');
          card.classList.add('customer-mosaic-card');
          card.innerHTML = cells[i].innerHTML;
          col.appendChild(card);
        }
        cardColumns.push(col);
      }
    } else {
      // Subsequent rows: each row is a card column with 2 images
      const col = document.createElement('div');
      col.classList.add('customer-mosaic-column');
      cells.forEach((cell) => {
        const card = document.createElement('div');
        card.classList.add('customer-mosaic-card');
        card.innerHTML = cell.innerHTML;
        col.appendChild(card);
      });
      cardColumns.push(col);
    }
  });

  // Build mosaic: left 2 columns, device center, right 2 columns
  const leftCols = cardColumns.slice(0, 2);
  const rightCols = cardColumns.slice(2, 4);

  leftCols.forEach((col, i) => {
    col.classList.add(`customer-mosaic-column-left-${i + 1}`);
    mosaicWrapper.appendChild(col);
  });

  if (deviceRow) {
    mosaicWrapper.appendChild(deviceRow);
  }

  rightCols.forEach((col, i) => {
    col.classList.add(`customer-mosaic-column-right-${i + 1}`);
    mosaicWrapper.appendChild(col);
  });

  // Remove original mosaic rows from block
  mosaicRows.forEach((row) => row.remove());

  // Append mosaic wrapper
  block.appendChild(mosaicWrapper);
}

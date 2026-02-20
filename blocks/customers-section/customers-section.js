export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // First row is the title area
  const titleRow = rows[0];
  titleRow.classList.add('customers-section-title');

  // Remaining rows are mosaic image cards
  const mosaicWrapper = document.createElement('div');
  mosaicWrapper.classList.add('customers-section-mosaic');

  // Group images into columns: col1(2), col2(2), device(1), col3(2), col4(2)
  const imageRows = rows.slice(1);

  // Device row (the phone mockup) — identified by having a tall/portrait image
  let deviceIdx = -1;
  imageRows.forEach((row, i) => {
    const img = row.querySelector('img');
    if (img) {
      const w = parseInt(img.getAttribute('width'), 10) || img.naturalWidth;
      const h = parseInt(img.getAttribute('height'), 10) || img.naturalHeight;
      if (h > w * 1.5) {
        deviceIdx = i;
      }
    }
  });

  // If no device found by ratio, assume first image is device
  if (deviceIdx === -1) deviceIdx = 0;

  const deviceRow = imageRows.splice(deviceIdx, 1)[0];

  // Create column groups from remaining card images
  const columns = [];
  const cardsPerCol = 2;
  for (let i = 0; i < imageRows.length; i += cardsPerCol) {
    const col = document.createElement('div');
    col.classList.add('customers-section-column');
    for (let j = i; j < Math.min(i + cardsPerCol, imageRows.length); j++) {
      const card = document.createElement('div');
      card.classList.add('customers-section-card');
      card.innerHTML = imageRows[j].querySelector('div')?.innerHTML || imageRows[j].innerHTML;
      col.appendChild(card);
    }
    columns.push(col);
  }

  // Build mosaic: left columns, device, right columns
  const leftCols = columns.slice(0, 2);
  const rightCols = columns.slice(2, 4);

  leftCols.forEach((col) => mosaicWrapper.appendChild(col));

  // Device element
  const deviceEl = document.createElement('div');
  deviceEl.classList.add('customers-section-device');
  deviceEl.innerHTML = deviceRow.querySelector('div')?.innerHTML || deviceRow.innerHTML;
  mosaicWrapper.appendChild(deviceEl);

  rightCols.forEach((col) => mosaicWrapper.appendChild(col));

  // Remove old image rows from block
  imageRows.forEach(() => {
    const last = [...block.children];
    if (last.length > 1) last[last.length - 1].remove();
  });
  if (deviceRow.parentElement) deviceRow.remove();

  // Clean up remaining non-title rows
  [...block.children].forEach((child, i) => {
    if (i > 0) child.remove();
  });

  block.appendChild(mosaicWrapper);
}

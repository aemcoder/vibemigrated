export default function decorate(block) {
  // Find the header row (first row with text content like eyebrow, heading, CTA)
  const rows = [...block.children];

  // Separate header row from mosaic image rows
  const headerRow = rows[0];
  const imageRows = rows.slice(1);

  // --- Build header section ---
  const header = document.createElement('div');
  header.classList.add('customer-cards-header');
  // Move header content from first row
  if (headerRow) {
    const cols = [...headerRow.children];
    if (cols.length > 0) {
      header.innerHTML = cols[0].innerHTML;
    }
    headerRow.remove();
  }

  // --- Build mosaic section ---
  const mosaic = document.createElement('div');
  mosaic.classList.add('customer-cards-mosaic');

  // Collect all images from remaining rows
  const allImages = [];
  imageRows.forEach((row) => {
    const img = row.querySelector('img');
    if (img) {
      allImages.push(img.cloneNode(true));
    }
    row.remove();
  });

  // The first image is the device (phone) — center piece
  // Remaining images are mosaic cards arranged in columns of 2
  const deviceImg = allImages[0];
  const cardImages = allImages.slice(1);

  // Build left columns (2 columns, each with 2 cards)
  const leftSide = document.createElement('div');
  leftSide.classList.add('customer-cards-side', 'customer-cards-left');

  // Build device center
  const deviceWrapper = document.createElement('div');
  deviceWrapper.classList.add('customer-cards-device');
  if (deviceImg) {
    deviceImg.classList.add('customer-cards-device-img');
    deviceWrapper.appendChild(deviceImg);
  }

  // Build right columns (2 columns, each with 2 cards)
  const rightSide = document.createElement('div');
  rightSide.classList.add('customer-cards-side', 'customer-cards-right');

  // Distribute cards: left gets first 4 (2 cols × 2), right gets next 4
  const leftCards = cardImages.slice(0, 4);
  const rightCards = cardImages.slice(4, 8);

  function buildColumn(images) {
    const col = document.createElement('div');
    col.classList.add('customer-cards-column');
    images.forEach((img) => {
      const card = document.createElement('div');
      card.classList.add('customer-cards-card');
      img.classList.add('customer-cards-card-img');
      card.appendChild(img);
      col.appendChild(card);
    });
    return col;
  }

  // Left side: 2 columns
  leftSide.appendChild(buildColumn(leftCards.slice(0, 2)));
  leftSide.appendChild(buildColumn(leftCards.slice(2, 4)));

  // Right side: 2 columns
  rightSide.appendChild(buildColumn(rightCards.slice(0, 2)));
  rightSide.appendChild(buildColumn(rightCards.slice(2, 4)));

  mosaic.appendChild(leftSide);
  mosaic.appendChild(deviceWrapper);
  mosaic.appendChild(rightSide);

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(header);
  block.appendChild(mosaic);
}

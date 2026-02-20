export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // Row 0: Title section (eyebrow, heading, CTA)
  const titleRow = rows[0];
  titleRow.classList.add('customer-showcase-title');

  // Find eyebrow paragraph
  const eyebrowP = titleRow.querySelector('p.eyebrow');
  if (eyebrowP) {
    eyebrowP.classList.add('customer-showcase-eyebrow');
  }

  // Find button wrapper
  const buttonWrapper = titleRow.querySelector('.button-container, p.button-wrapper');
  if (buttonWrapper) {
    buttonWrapper.classList.add('customer-showcase-cta');
    const btn = buttonWrapper.querySelector('a.button');
    if (btn) {
      btn.classList.add('customer-showcase-button');
      btn.classList.remove('primary', 'accent');
    }
  }

  // Row 1: Phone device image
  const phoneRow = rows[1];
  phoneRow.classList.add('customer-showcase-device');

  // Rows 2+: Card columns (each row = a column with 2 images)
  const mosaicWrapper = document.createElement('div');
  mosaicWrapper.classList.add('customer-showcase-mosaic');

  // Add phone device to mosaic
  mosaicWrapper.appendChild(phoneRow);

  // Add card columns
  for (let i = 2; i < rows.length; i++) {
    rows[i].classList.add('customer-showcase-column');
    const cells = [...rows[i].children];
    cells.forEach((cell) => cell.classList.add('customer-showcase-card'));
    mosaicWrapper.appendChild(rows[i]);
  }

  block.appendChild(mosaicWrapper);
}

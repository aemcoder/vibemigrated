export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the header
  const headerRow = rows[0];
  headerRow.classList.add('customers-section-header');

  // Find the eyebrow text and wrap it
  const headerCell = headerRow.querySelector(':scope > div');
  if (headerCell) {
    const firstP = headerCell.querySelector('p:first-child');
    if (firstP && !firstP.querySelector('a') && !firstP.querySelector('picture')) {
      firstP.classList.add('eyebrow');
    }
    // Style the CTA link as ghost button
    const links = headerCell.querySelectorAll('a');
    links.forEach((link) => {
      if (link.closest('.button-container') || link.parentElement.tagName === 'P') {
        link.classList.add('button', 'ghost');
        if (link.parentElement.tagName === 'P') {
          link.parentElement.classList.add('button-container');
        }
      }
    });
  }

  // Remaining rows form the mosaic
  const mosaicWrapper = document.createElement('div');
  mosaicWrapper.classList.add('customers-section-mosaic');

  rows.slice(1).forEach((row, index) => {
    row.classList.add('customers-section-column');
    // Mark the center column (device)
    if (index === 2) {
      row.classList.add('customers-section-device');
    }
    // Ensure images are properly displayed
    row.querySelectorAll('img').forEach((img) => {
      img.loading = 'lazy';
    });
    mosaicWrapper.appendChild(row);
  });

  block.appendChild(mosaicWrapper);
}

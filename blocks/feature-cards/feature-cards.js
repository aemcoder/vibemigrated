export default function decorate(block) {
  // Each row in the block is a card
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('feature-card');
    // The first (and only) column in each row
    const col = row.querySelector(':scope > div');
    if (col) {
      col.classList.add('feature-card-content');
      // Find the image (icon) and wrap it
      const img = col.querySelector('img');
      if (img) {
        const iconWrapper = document.createElement('div');
        iconWrapper.classList.add('feature-card-icon');
        img.parentElement.insertBefore(iconWrapper, img);
        iconWrapper.appendChild(img);
      }
    }
  });
}

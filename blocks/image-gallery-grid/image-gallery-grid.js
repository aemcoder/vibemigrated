export default function decorate(block) {
  // Each direct child div is a row containing one image
  const items = [...block.children];
  items.forEach((row) => {
    row.classList.add('image-gallery-grid-item');
    // The image is inside the first (and only) column div
    const col = row.querySelector(':scope > div');
    if (col) {
      const img = col.querySelector('img');
      if (img) {
        // Unwrap: move img directly into the row for cleaner grid layout
        row.innerHTML = '';
        row.appendChild(img);
      }
    }
  });
}

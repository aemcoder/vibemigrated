export default function decorate(block) {
  // Unwrap each row to get the image card directly
  const rows = [...block.children];
  rows.forEach((row) => {
    // Each row has a single column wrapper containing a picture > img
    const col = row.querySelector(':scope > div');
    if (col) {
      const picture = col.querySelector('picture');
      if (picture) {
        // Replace the row content with just the picture wrapper
        row.innerHTML = '';
        row.appendChild(picture);
      }
    }
    row.classList.add('image-grid-item');
  });
}

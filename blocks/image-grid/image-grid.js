export default function decorate(block) {
  // Each row in the block table becomes a grid item with a single image
  const items = [...block.children];
  items.forEach((item) => {
    item.classList.add('image-grid-item');
    // Get the inner cell div
    const cell = item.querySelector(':scope > div');
    if (cell) {
      cell.classList.add('image-grid-card');
    }
  });
}

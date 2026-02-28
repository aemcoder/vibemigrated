export default function decorate(block) {
  // Each row in the block contains a single image wrapped in a picture element.
  // Flatten the structure so images sit directly inside the grid container.
  const rows = [...block.children];
  rows.forEach((row) => {
    const pic = row.querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) {
        img.classList.add('image-grid-item');
        img.removeAttribute('width');
        img.removeAttribute('height');
      }
      // Replace the row with just the picture element for a flat grid
      row.replaceWith(pic);
    }
  });
}

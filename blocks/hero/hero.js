export default function decorate(block) {
  // Get the first row
  const row = block.children[0];
  if (!row) return;

  // Add layout class to the row for CSS grid
  row.classList.add('hero-row');

  // First column is text content
  const textCol = row.children[0];
  if (textCol) {
    textCol.classList.add('hero-text');
  }

  // Second column is media content
  const mediaCol = row.children[1];
  if (mediaCol) {
    mediaCol.classList.add('hero-media');

    // Wrap the picture in a glass container
    const picture = mediaCol.querySelector('picture');
    if (picture) {
      const glassWrapper = document.createElement('div');
      glassWrapper.classList.add('hero-glass');
      picture.parentElement.replaceWith(glassWrapper);
      glassWrapper.appendChild(picture);
    }
  }
}

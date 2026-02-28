export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('hero-content');
    cols[1].classList.add('hero-images');
  }

  // Group buttons into a button group
  const contentCol = cols[0];
  if (contentCol) {
    const buttonContainers = contentCol.querySelectorAll('.button-container');
    if (buttonContainers.length > 0) {
      const buttonGroup = document.createElement('div');
      buttonGroup.className = 'hero-button-group';
      buttonContainers.forEach((btn) => buttonGroup.append(btn));
      contentCol.append(buttonGroup);
    }
  }

  // Wrap images in a grid container
  const imagesCol = cols[1];
  if (imagesCol) {
    const images = imagesCol.querySelectorAll('picture');
    if (images.length > 0) {
      const grid = document.createElement('div');
      grid.className = 'hero-image-grid';
      images.forEach((pic) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'hero-image-item';
        wrapper.append(pic);
        grid.append(wrapper);
      });
      imagesCol.innerHTML = '';
      imagesCol.append(grid);
    }
  }
}

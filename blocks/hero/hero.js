export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('hero-text');
    cols[1].classList.add('hero-images');
  }

  // Group button containers side by side
  const textCol = cols[0];
  if (textCol) {
    const buttonContainers = textCol.querySelectorAll('.button-container');
    if (buttonContainers.length > 1) {
      const group = document.createElement('div');
      group.classList.add('hero-button-group');
      buttonContainers.forEach((bc) => group.appendChild(bc));
      textCol.appendChild(group);
    }
  }

  // Structure images into a grid
  const imageCol = cols[1];
  if (imageCol) {
    const pictures = imageCol.querySelectorAll('picture');
    if (pictures.length > 0) {
      const grid = document.createElement('div');
      grid.classList.add('hero-image-grid');
      pictures.forEach((pic) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('hero-image-item');
        wrapper.appendChild(pic);
        grid.appendChild(wrapper);
      });
      imageCol.textContent = '';
      imageCol.appendChild(grid);
    }
  }
}

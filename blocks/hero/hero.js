export default function decorate(block) {
  // Get the single row (1 row, 2 columns: text + images)
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  const textCol = cols[0];
  const imageCol = cols[1];

  if (textCol) {
    textCol.classList.add('hero-content');

    // Wrap button containers in a group for side-by-side layout
    const buttonContainers = textCol.querySelectorAll('.button-container');
    if (buttonContainers.length > 0) {
      const buttonGroup = document.createElement('div');
      buttonGroup.classList.add('hero-button-group');
      buttonContainers[0].before(buttonGroup);
      buttonContainers.forEach((bc) => buttonGroup.appendChild(bc));
    }
  }

  if (imageCol) {
    imageCol.classList.add('hero-images');

    // Build image grid: 2 images top row, remaining images below
    const pictures = imageCol.querySelectorAll('picture');
    if (pictures.length >= 2) {
      const grid = document.createElement('div');
      grid.classList.add('hero-image-grid');

      const topRow = document.createElement('div');
      topRow.classList.add('hero-image-row');

      pictures.forEach((pic, i) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('hero-image-item');
        wrapper.appendChild(pic);
        if (i < 2) {
          topRow.appendChild(wrapper);
        } else {
          grid.appendChild(wrapper);
        }
      });

      grid.prepend(topRow);
      imageCol.innerHTML = '';
      imageCol.appendChild(grid);
    }
  }
}

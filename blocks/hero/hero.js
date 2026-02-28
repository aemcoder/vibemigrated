export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  const textCol = cols[0];
  const imageCol = cols[1];

  // Mark columns
  if (textCol) textCol.classList.add('hero-text');

  if (imageCol) {
    imageCol.classList.add('hero-images');

    // Build image grid: 2 on top row, 1 on bottom row
    const pictures = imageCol.querySelectorAll('picture');
    if (pictures.length >= 2) {
      const grid = document.createElement('div');
      grid.classList.add('hero-image-grid');

      const topRow = document.createElement('div');
      topRow.classList.add('hero-image-row');

      const bottomRow = document.createElement('div');
      bottomRow.classList.add('hero-image-row');

      pictures.forEach((pic, i) => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('hero-image-wrapper');
        wrapper.appendChild(pic);
        if (i < 2) {
          topRow.appendChild(wrapper);
        } else {
          bottomRow.appendChild(wrapper);
        }
      });

      grid.appendChild(topRow);
      if (bottomRow.children.length > 0) {
        grid.appendChild(bottomRow);
      }

      imageCol.innerHTML = '';
      imageCol.appendChild(grid);
    }
  }

  // Group buttons — EDS wraps each link-only <p> in p.button-container
  const buttonContainers = textCol.querySelectorAll('p.button-container');
  if (buttonContainers.length > 0) {
    const group = document.createElement('div');
    group.classList.add('hero-button-group');
    buttonContainers.forEach((bc) => group.appendChild(bc));
    textCol.appendChild(group);
  }
}

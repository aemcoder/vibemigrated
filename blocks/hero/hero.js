export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const columns = [...row.children];
  const textCol = columns[0];
  const imageCols = columns.slice(1);

  // Clear block
  block.textContent = '';

  // Create content wrapper
  const content = document.createElement('div');
  content.className = 'hero-content';

  // Move text content
  while (textCol.firstChild) {
    content.appendChild(textCol.firstChild);
  }

  // Group button containers
  const buttonContainers = content.querySelectorAll('.button-container');
  if (buttonContainers.length > 0) {
    const btnGroup = document.createElement('div');
    btnGroup.className = 'hero-button-group';
    buttonContainers.forEach((bc, i) => {
      const link = bc.querySelector('a');
      if (link && i > 0) {
        link.classList.add('secondary');
      }
      btnGroup.appendChild(bc);
    });
    content.appendChild(btnGroup);
  }

  // Create image grid
  const imageGrid = document.createElement('div');
  imageGrid.className = 'hero-images';
  imageCols.forEach((col) => {
    const pic = col.querySelector('picture');
    if (pic) {
      const imgWrapper = document.createElement('div');
      imgWrapper.className = 'hero-image-item';
      imgWrapper.appendChild(pic);
      imageGrid.appendChild(imgWrapper);
    }
  });

  block.appendChild(content);
  block.appendChild(imageGrid);
}

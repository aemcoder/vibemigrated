export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const columns = [...row.children];
  const textCol = columns[0];
  const imageCols = columns.slice(1);

  // Build content wrapper from text column
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-content');
  while (textCol.firstChild) {
    contentWrapper.append(textCol.firstChild);
  }

  // Gather button containers into a group
  const buttonContainers = contentWrapper.querySelectorAll('.button-container');
  if (buttonContainers.length > 0) {
    const buttonGroup = document.createElement('div');
    buttonGroup.classList.add('hero-button-group');
    buttonContainers.forEach((bc) => buttonGroup.append(bc));
    contentWrapper.append(buttonGroup);
  }

  // Build image grid from remaining columns
  const imageGrid = document.createElement('div');
  imageGrid.classList.add('hero-image-grid');
  imageCols.forEach((col) => {
    const picture = col.querySelector('picture');
    if (picture) {
      const wrapper = document.createElement('div');
      wrapper.classList.add('hero-image-wrapper');
      wrapper.append(picture);
      imageGrid.append(wrapper);
    }
  });

  // Rebuild block
  block.textContent = '';
  block.append(contentWrapper, imageGrid);
}

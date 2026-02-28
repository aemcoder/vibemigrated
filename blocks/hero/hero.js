export default function decorate(block) {
  const rows = [...block.children];

  // Create content column (text + buttons)
  const content = document.createElement('div');
  content.className = 'hero-content';

  // Create image grid column
  const imageGrid = document.createElement('div');
  imageGrid.className = 'hero-images';

  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      const hasPicture = col.querySelector('picture');
      const hasHeading = col.querySelector('h1, h2, h3');
      const hasButton = col.querySelector('.button-container, a');

      if (hasPicture && !hasHeading && !hasButton) {
        // Image-only column goes to image grid
        const wrapper = document.createElement('div');
        wrapper.className = 'hero-image-wrapper';
        wrapper.append(...col.childNodes);
        imageGrid.append(wrapper);
      } else {
        // Text/button content goes to content column
        content.append(...col.childNodes);
      }
    });
  });

  // Wrap button containers in a group
  const buttonContainers = content.querySelectorAll('.button-container');
  if (buttonContainers.length > 0) {
    const btnGroup = document.createElement('div');
    btnGroup.className = 'hero-buttons';
    buttonContainers.forEach((btn) => btnGroup.append(btn));
    content.append(btnGroup);
  }

  block.textContent = '';
  block.append(content, imageGrid);
}

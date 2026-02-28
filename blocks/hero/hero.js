export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const [textCol, imageCol] = [...row.children];

  // Build text section
  const textSection = document.createElement('div');
  textSection.className = 'hero-text';

  if (textCol) {
    [...textCol.children].forEach((child) => {
      textSection.append(child);
    });
  }

  // Mark primary/secondary buttons
  const buttons = textSection.querySelectorAll('a.button');
  buttons.forEach((btn, i) => {
    if (i === 0) {
      btn.classList.add('primary');
    } else {
      btn.classList.add('secondary');
    }
  });

  // Build image grid
  const imageGrid = document.createElement('div');
  imageGrid.className = 'hero-image-grid';

  if (imageCol) {
    [...imageCol.children].forEach((child) => {
      const item = document.createElement('div');
      item.className = 'hero-image-item';
      item.append(child);
      imageGrid.append(item);
    });
  }

  // Clear and rebuild
  block.textContent = '';
  block.append(textSection);
  block.append(imageGrid);
}

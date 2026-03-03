export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const [textCol, imageCol] = row.children;

  if (textCol) {
    textCol.classList.add('hero-text');

    // Group button containers together
    const buttons = textCol.querySelectorAll('.button-container');
    if (buttons.length > 0) {
      const buttonGroup = document.createElement('div');
      buttonGroup.classList.add('hero-button-group');
      buttons.forEach((btn) => buttonGroup.appendChild(btn));
      textCol.appendChild(buttonGroup);
    }
  }

  if (imageCol) {
    imageCol.classList.add('hero-images');
  }
}

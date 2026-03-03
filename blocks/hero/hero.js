export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  const textCol = cols[0];
  const imageCol = cols[1];

  if (textCol) {
    textCol.classList.add('hero-content');

    // Group button wrappers together
    const buttons = textCol.querySelectorAll('p.button-container, p.button-wrapper');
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

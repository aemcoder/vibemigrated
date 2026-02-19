export default function decorate(block) {
  const cols = [...block.children];
  block.classList.add(`columns-hero-${cols.length}-cols`);

  cols.forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell) => {
      // Identify text vs image columns
      const hasImage = cell.querySelector('picture');
      const hasText = cell.querySelector('h1, h2, h3, h4, h5, h6, p');

      if (hasImage && !hasText) {
        cell.classList.add('columns-hero-image');
      } else if (hasText) {
        cell.classList.add('columns-hero-text');
      }

      // Wrap button pairs for inline layout
      const buttons = cell.querySelectorAll('.button-container');
      if (buttons.length > 1) {
        const buttonGroup = document.createElement('div');
        buttonGroup.classList.add('columns-hero-button-group');
        buttons[0].parentNode.insertBefore(buttonGroup, buttons[0]);
        buttons.forEach((btn) => buttonGroup.appendChild(btn));
      }
    });
  });
}

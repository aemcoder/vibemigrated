export default function decorate(block) {
  // Get all rows (direct div children of the block)
  const rows = [...block.children];
  if (rows.length < 2) return;

  const contentRow = rows[0];
  const mediaRow = rows[1];

  // Mark content and media wrappers
  contentRow.classList.add('hero-content');
  mediaRow.classList.add('hero-media');

  // Group buttons together
  const contentInner = contentRow.querySelector('div');
  if (contentInner) {
    const buttonContainers = contentInner.querySelectorAll('.button-container');
    if (buttonContainers.length > 0) {
      const buttonGroup = document.createElement('div');
      buttonGroup.classList.add('hero-button-group');
      buttonContainers.forEach((bc) => {
        buttonGroup.append(bc);
      });
      contentInner.append(buttonGroup);
    }
  }

  // Ensure hero image loads eagerly (it's above the fold)
  const img = mediaRow.querySelector('img');
  if (img) {
    img.setAttribute('loading', 'eager');
  }
}

export default function decorate(block) {
  // Get all rows
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row is the main screenshot image
  const mainRow = rows[0];
  const mainPicture = mainRow.querySelector('picture');

  if (mainPicture) {
    // Create structure: media container > glass wrapper > picture
    const mediaContainer = document.createElement('div');
    mediaContainer.classList.add('hero-transition-media');

    const glassWrapper = document.createElement('div');
    glassWrapper.classList.add('hero-transition-glass');

    glassWrapper.appendChild(mainPicture.cloneNode(true));
    mediaContainer.appendChild(glassWrapper);

    // Clear block and rebuild
    block.textContent = '';
    block.appendChild(mediaContainer);
  }
}

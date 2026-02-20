export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  if (columns.length < 2) return;

  const [textCol, mediaCol] = columns;

  // Tag columns for CSS targeting
  textCol.classList.add('hero-content');
  mediaCol.classList.add('hero-media');

  // Find the image in media column and add glass wrapper
  const picture = mediaCol.querySelector('picture');
  if (picture) {
    const glassWrapper = document.createElement('div');
    glassWrapper.classList.add('hero-glass');
    picture.parentElement.insertBefore(glassWrapper, picture);
    glassWrapper.appendChild(picture);
  }

  // Find buttons and wrap them in a button group
  const buttonWrappers = textCol.querySelectorAll('.button-wrapper');
  if (buttonWrappers.length > 0) {
    const buttonGroup = document.createElement('div');
    buttonGroup.classList.add('hero-button-group');
    buttonWrappers[0].parentElement.insertBefore(buttonGroup, buttonWrappers[0]);
    buttonWrappers.forEach((bw) => buttonGroup.appendChild(bw));
  }
}

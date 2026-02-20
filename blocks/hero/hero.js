export default function decorate(block) {
  // Save references to the content row and cell BEFORE moving picture
  const row = block.querySelector(':scope > div');
  if (!row) return;
  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Extract the picture for background usage
  const picture = cell.querySelector('picture');
  if (picture) {
    const pictureParent = picture.closest('p') || picture.parentElement;

    // Create background image container
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-bg');
    bgContainer.append(picture);
    block.prepend(bgContainer);

    // Remove the now-empty paragraph wrapper if it exists
    if (pictureParent && pictureParent.tagName === 'P' && !pictureParent.hasChildNodes()) {
      pictureParent.remove();
    }
  }

  // Add classes to the content elements (references saved before prepend)
  row.classList.add('hero-content');
  cell.classList.add('hero-text');

  // Style the CTA button
  const cta = cell.querySelector('a');
  if (cta) {
    cta.classList.add('hero-cta');
    // Add arrow indicator
    const arrow = document.createElement('span');
    arrow.classList.add('hero-cta-arrow');
    arrow.textContent = '\u203A';
    cta.append(arrow);
  }
}

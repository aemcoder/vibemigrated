export default function decorate(block) {
  // Find the picture element and restructure for full-bleed image display
  const picture = block.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.classList.add('networking-image__img');
    }

    // Create image container for proper aspect ratio control
    const imageContainer = document.createElement('div');
    imageContainer.classList.add('networking-image__container');
    imageContainer.appendChild(picture);

    // Clear block and insert structured content
    block.textContent = '';
    block.appendChild(imageContainer);
  }
}

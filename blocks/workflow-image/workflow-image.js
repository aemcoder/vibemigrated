export default function decorate(block) {
  // Get the image from the first row/column
  const pic = block.querySelector('picture');
  if (pic) {
    const img = pic.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
    // Create a media wrapper for the glass effect
    const mediaWrapper = document.createElement('div');
    mediaWrapper.classList.add('workflow-image-media');
    // Create inner glass wrapper
    const glassWrapper = document.createElement('div');
    glassWrapper.classList.add('workflow-image-glass');
    glassWrapper.append(pic);
    mediaWrapper.append(glassWrapper);
    // Clear block and add structured content
    block.textContent = '';
    block.append(mediaWrapper);
  }
}

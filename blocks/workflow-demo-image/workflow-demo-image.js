export default function decorate(block) {
  // Wrap the image in a media container for styling
  const picture = block.querySelector('picture');
  if (picture) {
    const mediaWrapper = document.createElement('div');
    mediaWrapper.className = 'workflow-demo-image-media';

    // Create glass wrapper for the glow effect
    const glassWrapper = document.createElement('div');
    glassWrapper.className = 'workflow-demo-image-glass';

    picture.parentElement.insertBefore(mediaWrapper, picture);
    glassWrapper.appendChild(picture);
    mediaWrapper.appendChild(glassWrapper);
  }

  // Remove the default row/column wrappers for cleaner layout
  const rows = [...block.children];
  rows.forEach((row) => {
    const media = row.querySelector('.workflow-demo-image-media');
    if (media) {
      block.appendChild(media);
      row.remove();
    }
  });
}

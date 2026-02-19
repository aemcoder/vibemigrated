export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];
  if (!rows.length) return;

  // First row should contain the main product screenshot
  const firstRow = rows[0];
  const firstCol = firstRow?.children?.[0];
  if (!firstCol) return;

  // Find the image in the first row
  const picture = firstCol.querySelector('picture');
  if (picture) {
    // Create the media container structure
    const mediaContainer = document.createElement('div');
    mediaContainer.className = 'video-transition-media';

    const mediaInner = document.createElement('div');
    mediaInner.className = 'video-transition-inner';

    const glassWrapper = document.createElement('div');
    glassWrapper.className = 'video-transition-glass';

    // Move the picture into the glass wrapper
    glassWrapper.appendChild(picture);
    mediaInner.appendChild(glassWrapper);
    mediaContainer.appendChild(mediaInner);

    // Create shadow wrapper for decorative glow effect
    const shadowWrapper = document.createElement('div');
    shadowWrapper.className = 'video-transition-shadow';

    // Check for shadow images in subsequent rows
    const shadowImages = [];
    for (let i = 1; i < rows.length; i++) {
      const pics = rows[i].querySelectorAll('picture');
      pics.forEach((pic) => shadowImages.push(pic));
    }

    if (shadowImages.length > 0) {
      // Use provided shadow images
      const shadowBottom = document.createElement('div');
      shadowBottom.className = 'video-transition-shadow-bottom';

      const shadowRight = document.createElement('div');
      shadowRight.className = 'video-transition-shadow-right';

      shadowImages.forEach((pic, index) => {
        const wrapper = document.createElement('div');
        wrapper.className = `video-transition-shadow-part shadow-part-${index}`;
        wrapper.appendChild(pic);
        if (index < 3) {
          shadowBottom.appendChild(wrapper);
        } else {
          shadowRight.appendChild(wrapper);
        }
      });

      shadowWrapper.appendChild(shadowBottom);
      shadowWrapper.appendChild(shadowRight);
    }

    // Clear block and rebuild
    block.textContent = '';
    block.appendChild(mediaContainer);
    if (shadowImages.length > 0 || shadowWrapper.children.length === 0) {
      block.appendChild(shadowWrapper);
    }
  }
}

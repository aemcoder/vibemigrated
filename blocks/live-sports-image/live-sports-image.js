export default function decorate(block) {
  // Find the image in the block and optimize its display
  const picture = block.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
    // Unwrap picture from any paragraph wrappers for cleaner layout
    const parent = picture.parentElement;
    if (parent && parent.tagName === 'P') {
      parent.replaceWith(picture);
    }
  }

  // Remove any empty/text-only elements that aren't the image
  const firstRow = block.querySelector(':scope > div');
  if (firstRow) {
    const firstCol = firstRow.querySelector(':scope > div');
    if (firstCol) {
      // Keep only the picture element, remove headings/paragraphs
      [...firstCol.children].forEach((child) => {
        if (child.tagName !== 'PICTURE' && !child.querySelector('picture')) {
          child.remove();
        }
      });
    }
  }
}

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
}

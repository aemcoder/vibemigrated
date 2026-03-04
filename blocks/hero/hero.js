export default function decorate(block) {
  // Find the picture element and promote it for background positioning
  const picture = block.querySelector('picture');
  if (picture) {
    const pictureParent = picture.closest('p') || picture.parentElement;
    // Move picture to be a direct child of the block
    block.prepend(picture);
    // Remove the empty paragraph wrapper if it's now empty
    if (pictureParent && pictureParent.tagName === 'P' && !pictureParent.textContent.trim()) {
      pictureParent.remove();
    }
  }

  // Add content class to the remaining content wrapper
  const row = block.querySelector(':scope > div');
  if (row) {
    const cell = row.querySelector(':scope > div');
    if (cell) {
      cell.classList.add('hero-content');
    }
  }
}

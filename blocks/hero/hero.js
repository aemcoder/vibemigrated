export default function decorate(block) {
  // The hero block uses background image from the first picture element
  const picture = block.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      block.style.backgroundImage = `url(${img.src})`;
      block.style.backgroundSize = 'cover';
      block.style.backgroundPosition = 'center center';
    }
    // Hide the entire ROW containing the picture (go up to the row div)
    let rowDiv = picture.closest('div');
    // Walk up until we find a direct child of the block
    while (rowDiv && rowDiv.parentElement !== block) {
      rowDiv = rowDiv.parentElement;
    }
    if (rowDiv) {
      rowDiv.classList.add('hero-bg-source');
    }
  }

  // Mark the content row for styling
  const rows = [...block.children];
  const contentRow = rows.find((row) => !row.classList.contains('hero-bg-source'));
  if (contentRow) {
    contentRow.classList.add('hero-content');
  }
}

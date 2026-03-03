export default function decorate(block) {
  // Get the first row's first cell
  const cell = block.querySelector(':scope > div > div');
  if (!cell) return;

  // Find the picture element
  const picture = cell.querySelector('picture');
  if (!picture) return;

  // Get the picture's parent paragraph and remove it
  const pictureParagraph = picture.closest('p');

  // Create image container
  const imageContainer = document.createElement('div');
  imageContainer.classList.add('shamrock-season-banner-image');
  imageContainer.append(picture);

  // Remove the now-empty paragraph
  if (pictureParagraph && pictureParagraph.parentElement === cell) {
    pictureParagraph.remove();
  }

  // Create content container with remaining elements
  const contentContainer = document.createElement('div');
  contentContainer.classList.add('shamrock-season-banner-content');

  // Move remaining content to content container
  while (cell.firstChild) {
    contentContainer.append(cell.firstChild);
  }

  // Add both containers to the cell
  cell.append(imageContainer);
  cell.append(contentContainer);
}

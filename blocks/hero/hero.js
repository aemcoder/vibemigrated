export default function decorate(block) {
  // Get the first (only) row content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Find the image and move it to a background container
  const picture = col.querySelector('picture');
  if (picture) {
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-background');
    bgContainer.append(picture);
    block.prepend(bgContainer);
  }

  // Wrap remaining content as the foreground overlay
  const content = document.createElement('div');
  content.classList.add('hero-content');

  // Move all remaining children from col to content wrapper
  while (col.firstChild) {
    content.append(col.firstChild);
  }

  // Replace original row with the content overlay
  row.replaceWith(content);
}

export default function decorate(block) {
  // Get the first row/cell which contains the content
  const firstRow = block.querySelector(':scope > div');
  if (!firstRow) return;

  const firstCell = firstRow.querySelector(':scope > div');
  if (!firstCell) return;

  // Find the picture element for the background
  const picture = firstCell.querySelector('picture');
  const heading = firstCell.querySelector('h1, h2');

  if (picture) {
    // Create background container
    const bgContainer = document.createElement('div');
    bgContainer.className = 'r-header-background';
    bgContainer.append(picture);
    block.prepend(bgContainer);
  }

  if (heading) {
    // Create content wrapper for the heading
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'r-header-content';
    contentWrapper.append(heading);
    block.append(contentWrapper);
  }

  // Remove the original row structure if we've restructured
  if (picture || heading) {
    firstRow.remove();
  }
}

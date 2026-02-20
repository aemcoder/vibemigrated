export default function decorate(block) {
  const rows = [...block.children];

  // Check if first row has an image (background media)
  const firstRow = rows[0];
  const bgImg = firstRow?.querySelector('img');

  if (bgImg) {
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('quote-bg');
    bgWrapper.appendChild(bgImg);
    block.prepend(bgWrapper);
    firstRow.remove();
  }

  // Wrap remaining content rows in a content container
  const contentDiv = document.createElement('div');
  contentDiv.classList.add('quote-content');
  const remainingRows = [...block.querySelectorAll(':scope > div:not(.quote-bg)')];
  remainingRows.forEach((row) => contentDiv.appendChild(row));
  block.appendChild(contentDiv);
}

export default function decorate(block) {
  // Get the single row/cell content
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');

  if (!cell) return;

  // Find the image and wrap it as background
  const picture = cell.querySelector('picture');
  if (picture) {
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('feature-showcase-background');
    bgWrapper.append(picture);
    block.prepend(bgWrapper);
  }

  // Wrap remaining content
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('feature-showcase-content');

  // Move heading and button elements
  const heading = cell.querySelector('h1, h2, h3');
  const buttonP = cell.querySelector('p:last-of-type');

  if (heading) contentWrapper.append(heading);
  if (buttonP) {
    buttonP.classList.add('feature-showcase-cta');
    contentWrapper.append(buttonP);
  }

  // Replace original row with content wrapper
  if (row) row.remove();
  block.append(contentWrapper);
}

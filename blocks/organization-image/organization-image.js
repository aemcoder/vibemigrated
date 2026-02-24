export default function decorate(block) {
  // Get the single row/column content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');

  if (!col) return;

  // Find the picture element for the background image
  const picture = col.querySelector('picture');
  const heading = col.querySelector('h2');
  const buttonParagraph = col.querySelector('p:last-of-type');

  // Create the background container with the image
  if (picture) {
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('organization-image-bg');
    bgContainer.append(picture);

    // Add a glow overlay
    const glowOverlay = document.createElement('div');
    glowOverlay.classList.add('organization-image-glow');
    bgContainer.append(glowOverlay);

    block.prepend(bgContainer);
  }

  // Wrap the text content in a content container
  const contentContainer = document.createElement('div');
  contentContainer.classList.add('organization-image-content');

  if (heading) {
    contentContainer.append(heading);
  }

  if (buttonParagraph) {
    const link = buttonParagraph.querySelector('a');
    if (link) {
      link.classList.add('organization-image-cta');
      // Remove button classes that EDS auto-adds
      link.classList.remove('button', 'primary', 'secondary', 'accent');
    }
    contentContainer.append(buttonParagraph);
  }

  // Remove the original row structure and append new layout
  row.remove();
  block.append(contentContainer);
}

export default function decorate(block) {
  // Get the first row/column content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Find the picture element and move it to be the background
  const picture = col.querySelector('picture');

  // Create a background container
  const bgContainer = document.createElement('div');
  bgContainer.classList.add('hero-background');
  if (picture) {
    bgContainer.append(picture);
  }

  // Wrap remaining content in a content container
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-content');

  // Move remaining children from col to content wrapper
  while (col.firstChild) {
    contentWrapper.append(col.firstChild);
  }

  // Find the CTA link and ensure button styling
  const ctaLink = contentWrapper.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('hero-cta');
  }

  // Replace original row structure with our layout
  block.innerHTML = '';
  block.append(bgContainer);
  block.append(contentWrapper);
}

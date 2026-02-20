export default function decorate(block) {
  // Find the image and content elements
  const picture = block.querySelector('picture');

  // Create background wrapper
  const bgWrapper = document.createElement('div');
  bgWrapper.classList.add('hero-background');

  if (picture) {
    bgWrapper.appendChild(picture.cloneNode(true));
    // Remove original picture paragraph
    const picParent = picture.closest('p') || picture.parentElement;
    if (picParent && picParent.tagName === 'P') {
      picParent.remove();
    }
  }

  // Wrap remaining content
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-content');

  // Move all remaining content into the content wrapper
  const row = block.querySelector(':scope > div > div');
  if (row) {
    while (row.firstChild) {
      contentWrapper.appendChild(row.firstChild);
    }
  }

  // Add strapline class to the paragraph after h1
  const h1 = contentWrapper.querySelector('h1');
  if (h1) {
    const nextP = h1.nextElementSibling;
    if (nextP && nextP.tagName === 'P' && !nextP.querySelector('a')) {
      nextP.classList.add('hero-strapline');
    }
  }

  // Style CTA buttons
  const ctaLinks = contentWrapper.querySelectorAll('p a');
  ctaLinks.forEach((link) => {
    link.classList.add('hero-cta');
    const wrapper = link.closest('p');
    if (wrapper) {
      wrapper.classList.add('hero-cta-wrapper');
    }
  });

  // Clear the block and rebuild
  block.textContent = '';
  block.appendChild(bgWrapper);
  block.appendChild(contentWrapper);
}

export default function decorate(block) {
  // Find the image and move it to background
  const pic = block.querySelector('picture');
  if (pic) {
    // Remove the picture's parent paragraph if it exists
    const picParent = pic.parentElement;
    if (picParent && picParent.tagName === 'P') {
      picParent.remove();
    } else {
      pic.remove();
    }

    // Create background image container
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('top-hero-bg');
    bgContainer.append(pic);
    block.prepend(bgContainer);
  }

  // Create overlay for text contrast
  const overlay = document.createElement('div');
  overlay.classList.add('top-hero-overlay');
  block.prepend(overlay);

  // Wrap remaining content in a content container
  const contentDiv = block.querySelector(':scope > div > div');
  if (contentDiv) {
    contentDiv.classList.add('top-hero-content');
  }

  // Style the CTA button
  const button = block.querySelector('a.button');
  if (button) {
    button.classList.add('top-hero-cta');
  }
}

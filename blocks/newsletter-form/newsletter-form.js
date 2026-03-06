export default function decorate(block) {
  // Get the single row/column content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Find the image, wrap it for overlay positioning
  const picture = col.querySelector('picture');
  if (picture) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'newsletter-form-image';
    picture.parentElement.replaceWith(imgWrapper);
    imgWrapper.appendChild(picture);

    // Create dark overlay
    const overlay = document.createElement('div');
    overlay.className = 'newsletter-form-overlay';
    imgWrapper.appendChild(overlay);
  }

  // Wrap remaining text content
  const textElements = col.querySelectorAll('h1, h2, h3, h4, h5, h6, p');
  if (textElements.length > 0) {
    const textWrapper = document.createElement('div');
    textWrapper.className = 'newsletter-form-content';
    // Move all text elements into wrapper
    [...textElements].forEach((el) => {
      // Check if it contains a link styled as button
      const link = el.querySelector('a');
      if (link) {
        const btnWrapper = document.createElement('div');
        btnWrapper.className = 'newsletter-form-cta';
        link.className = 'button newsletter-form-button';
        btnWrapper.appendChild(link);
        textWrapper.appendChild(btnWrapper);
        el.remove();
      } else {
        textWrapper.appendChild(el);
      }
    });
    col.appendChild(textWrapper);
  }
}

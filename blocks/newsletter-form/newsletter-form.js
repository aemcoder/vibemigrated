export default function decorate(block) {
  // The newsletter form block uses a background image with text overlay
  const rows = [...block.children];

  if (rows.length > 0) {
    // First row contains the background image
    const imageRow = rows[0];
    const picture = imageRow.querySelector('picture');
    if (picture) {
      picture.classList.add('newsletter-form-bg');
      block.prepend(picture);
      imageRow.remove();
    }
  }

  // Wrap remaining content in a container
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('newsletter-form-content');

  [...block.children].forEach((child) => {
    if (child.tagName !== 'PICTURE') {
      contentWrapper.append(child);
    }
  });

  block.append(contentWrapper);
}

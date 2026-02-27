export default function decorate(block) {
  // Extract the picture element to use as background
  const picture = block.querySelector('picture');
  if (picture) {
    const pictureParent = picture.closest('p');

    // Create background container
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-bg');
    bgContainer.append(picture);

    // Remove the now-empty paragraph
    if (pictureParent) pictureParent.remove();

    // Insert background as first child of block
    block.prepend(bgContainer);
  }

  // Mark content rows
  [...block.children].forEach((row) => {
    if (!row.classList.contains('hero-bg')) {
      row.classList.add('hero-body');
      const inner = row.querySelector(':scope > div');
      if (inner) {
        inner.classList.add('hero-content');
      }
    }
  });

  // Add arrow to CTA button
  const cta = block.querySelector('.button-container a, a.button');
  if (cta) {
    const arrow = document.createElement('span');
    arrow.classList.add('hero-cta-arrow');
    arrow.textContent = '\u203A';
    cta.append(arrow);
  }
}

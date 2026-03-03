export default function decorate(block) {
  // After EDS decoration, block structure is:
  // .newsletter-form.block > div (row) > div (col) > [p>picture, h2, p, p.button-wrapper]
  const row = block.children[0];
  if (!row) return;
  const col = row.children[0];
  if (!col) return;

  // Find picture and extract it
  const pictureP = col.querySelector('p:has(> picture), p > picture');
  let picture;
  if (pictureP) {
    picture = pictureP.tagName === 'PICTURE' ? pictureP : pictureP.querySelector('picture');
  }

  if (picture) {
    // Move picture to be a direct child of block for absolute positioning
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('newsletter-form-bg');
    bgWrapper.append(picture);
    block.prepend(bgWrapper);

    // Remove the now-empty <p> that held the picture
    if (pictureP && pictureP.tagName === 'P') {
      pictureP.remove();
    }
  }

  // Add overlay div
  const overlay = document.createElement('div');
  overlay.classList.add('newsletter-form-overlay');
  block.insertBefore(overlay, row);

  // Mark content wrapper
  row.classList.add('newsletter-form-content');
}

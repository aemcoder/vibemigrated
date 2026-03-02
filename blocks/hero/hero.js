export default function decorate(block) {
  // Get the first (and only) row's content cell
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Find the picture element (background image) - may be inside a <p>
  const picture = cell.querySelector('picture');
  if (picture) {
    // Remove the wrapping <p> if picture is inside one
    const pictureParent = picture.parentElement;
    if (pictureParent && pictureParent.tagName === 'P') {
      pictureParent.remove();
    }

    // Create background wrapper with the picture
    const bgWrapper = document.createElement('div');
    bgWrapper.classList.add('hero-background');
    bgWrapper.append(picture);
    block.prepend(bgWrapper);
  }

  // Wrap remaining content (heading, strapline, CTA)
  const overlay = document.createElement('div');
  overlay.classList.add('hero-content');

  // Move all remaining children from the cell into the overlay
  while (cell.firstChild) {
    overlay.append(cell.firstChild);
  }

  // Clean up original row structure and append overlay
  if (row) row.remove();
  block.append(overlay);

  // Add arrow icon to the CTA button
  const ctaLink = overlay.querySelector('a');
  if (ctaLink) {
    const arrow = document.createElement('span');
    arrow.classList.add('hero-cta-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    ctaLink.append(arrow);
  }
}

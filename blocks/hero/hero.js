export default function decorate(block) {
  // Get the first row/column content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');
  if (!col) return;

  // Find the image and move it to background
  const picture = col.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      // Create background image container
      const bgWrapper = document.createElement('div');
      bgWrapper.classList.add('hero-background');
      bgWrapper.style.backgroundImage = `url(${img.src})`;
      // Remove picture paragraph from content flow
      const picParent = picture.closest('p') || picture.parentElement;
      if (picParent && picParent.tagName === 'P') {
        picParent.remove();
      } else {
        picture.remove();
      }
      block.prepend(bgWrapper);
    }
  }

  // Wrap remaining content for overlay positioning
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-content');
  while (col.firstChild) {
    contentWrapper.appendChild(col.firstChild);
  }
  col.appendChild(contentWrapper);

  // Add arrow icon to CTA button
  const ctaLink = block.querySelector('a.button');
  if (ctaLink) {
    const arrow = document.createElement('span');
    arrow.classList.add('hero-cta-arrow');
    arrow.textContent = '\u203A';
    ctaLink.appendChild(arrow);
  }
}

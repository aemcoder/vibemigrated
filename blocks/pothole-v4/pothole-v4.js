/**
 * Pothole V4 Block
 * A full-width section with text content on the left and a large decorative media on the right.
 * Content model: Row 1 = Image/Video, Row 2 = Heading + CTA link
 */
export default function decorate(block) {
  // Get all rows
  const rows = [...block.children];

  // First row contains the background media
  const mediaRow = rows[0];
  const contentRow = rows[1];

  // Extract media (image or video placeholder)
  let mediaElement = null;
  if (mediaRow) {
    const picture = mediaRow.querySelector('picture');
    if (picture) {
      mediaElement = picture;
    }
  }

  // Extract content (heading and link)
  let heading = null;
  let ctaLink = null;
  if (contentRow) {
    heading = contentRow.querySelector('h1, h2, h3, h4, h5, h6');
    ctaLink = contentRow.querySelector('a');
  }

  // Clear block and rebuild structure
  block.textContent = '';

  // Create background container
  const backgroundContainer = document.createElement('div');
  backgroundContainer.className = 'pothole-v4-background';

  if (mediaElement) {
    const mediaWrapper = document.createElement('div');
    mediaWrapper.className = 'pothole-v4-media';
    mediaWrapper.appendChild(mediaElement.cloneNode(true));
    backgroundContainer.appendChild(mediaWrapper);
  }

  // Add glow overlay effect
  const glowOverlay = document.createElement('div');
  glowOverlay.className = 'pothole-v4-glow';
  backgroundContainer.appendChild(glowOverlay);

  block.appendChild(backgroundContainer);

  // Create content container
  const contentContainer = document.createElement('div');
  contentContainer.className = 'pothole-v4-content';

  if (heading) {
    const headingClone = heading.cloneNode(true);
    contentContainer.appendChild(headingClone);
  }

  if (ctaLink) {
    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'pothole-v4-button-group';

    const linkClone = ctaLink.cloneNode(true);
    linkClone.className = 'pothole-v4-cta';

    // Add arrow icon
    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'pothole-v4-arrow';
    arrowSpan.innerHTML = `<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5c-1.9-2-1.8-5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z" fill="currentColor"/></svg>`;
    linkClone.appendChild(arrowSpan);

    buttonGroup.appendChild(linkClone);
    contentContainer.appendChild(buttonGroup);
  }

  block.appendChild(contentContainer);
}

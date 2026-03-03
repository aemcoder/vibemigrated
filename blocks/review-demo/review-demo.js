export default function decorate(block) {
  // Extract content elements
  const picture = block.querySelector('picture');
  const heading = block.querySelector('h2');
  const attribution = block.querySelector('p em')?.closest('p');

  // Create media container (positioned right background)
  const mediaContainer = document.createElement('div');
  mediaContainer.classList.add('review-demo-media');
  if (picture) {
    mediaContainer.append(picture);
  }
  // Add glow overlay
  const glow = document.createElement('div');
  glow.classList.add('review-demo-glow');
  mediaContainer.append(glow);

  // Create text content container (bottom-left overlay)
  const contentContainer = document.createElement('div');
  contentContainer.classList.add('review-demo-content');
  if (heading) contentContainer.append(heading);
  if (attribution) contentContainer.append(attribution);

  // Clear block and rebuild structure
  block.textContent = '';
  block.append(mediaContainer);
  block.append(contentContainer);
}

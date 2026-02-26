export default function decorate(block) {
  // Get the first (only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const col = row.querySelector(':scope > div');
  if (!col) return;

  // Extract content elements
  const picture = col.querySelector('picture');
  const heading = col.querySelector('h1, h2, h3');
  const description = col.querySelector('p:not(:has(picture)):not(:has(a))');
  const link = col.querySelector('a');

  // Build the video CTA structure
  block.textContent = '';

  // Create background image container
  const bgContainer = document.createElement('div');
  bgContainer.className = 'video-cta-background';

  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.loading = 'eager';
    }
    bgContainer.appendChild(picture);
  }

  // Create gradient overlay
  const gradient = document.createElement('div');
  gradient.className = 'video-cta-gradient';
  bgContainer.appendChild(gradient);

  // Create play button
  const playButton = document.createElement('div');
  playButton.className = 'video-cta-play';
  playButton.setAttribute('aria-label', 'Play video');
  playButton.innerHTML = '<span class="play-icon"></span>';
  bgContainer.appendChild(playButton);

  block.appendChild(bgContainer);

  // Create text overlay
  const textOverlay = document.createElement('div');
  textOverlay.className = 'video-cta-content';

  if (heading) {
    textOverlay.appendChild(heading);
  }

  if (description) {
    textOverlay.appendChild(description);
  }

  if (link) {
    const ctaWrapper = document.createElement('p');
    ctaWrapper.className = 'video-cta-link';
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    ctaWrapper.appendChild(link);
    textOverlay.appendChild(ctaWrapper);
  }

  block.appendChild(textOverlay);

  // Handle play button click — navigate to video URL
  if (link) {
    playButton.addEventListener('click', () => {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    });
  }
}

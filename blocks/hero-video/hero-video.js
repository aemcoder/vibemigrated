export default function decorate(block) {
  // Single row with two columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('hero-video-text');
    cols[1].classList.add('hero-video-media');
  }

  // Style the CTA link
  const ctaLink = block.querySelector('.hero-video-text a');
  if (ctaLink) {
    ctaLink.classList.add('hero-video-cta');
  }

  // Add play button overlay on the video thumbnail
  const picture = block.querySelector('.hero-video-media picture');
  if (picture) {
    const container = document.createElement('div');
    container.classList.add('hero-video-img-container');
    picture.parentNode.insertBefore(container, picture);
    container.appendChild(picture);

    const overlay = document.createElement('div');
    overlay.classList.add('hero-video-play-overlay');
    overlay.setAttribute('aria-label', 'Play video');
    container.appendChild(overlay);
  }
}

export default function decorate(block) {
  // Get the single row
  const row = block.children[0];
  if (!row) return;

  // Get the two columns
  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('hero-video-text');
    cols[1].classList.add('hero-video-media');
  }

  // Style the CTA button
  const link = block.querySelector('.hero-video-text a');
  if (link) {
    link.classList.add('hero-video-cta');
  }

  // Add play button overlay on the image
  const imgWrapper = block.querySelector('.hero-video-media picture');
  if (imgWrapper) {
    const overlay = document.createElement('div');
    overlay.classList.add('hero-video-play-overlay');
    overlay.setAttribute('aria-label', 'Play video');
    const parent = imgWrapper.parentElement;
    parent.style.position = 'relative';
    parent.style.display = 'inline-block';
    parent.appendChild(overlay);
  }
}

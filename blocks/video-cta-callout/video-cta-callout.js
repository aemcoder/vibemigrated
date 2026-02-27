export default function decorate(block) {
  // Remove EDS button decoration from the CTA link
  const link = block.querySelector('a');
  if (link) {
    link.classList.remove('button', 'primary', 'secondary', 'accent');
    const wrapper = link.closest('.button-wrapper');
    if (wrapper) wrapper.classList.remove('button-wrapper');
  }

  // Set image to eager loading
  const img = block.querySelector('img');
  if (img) img.loading = 'eager';

  // Add play button overlay
  const playBtn = document.createElement('button');
  playBtn.className = 'video-cta-callout-play';
  playBtn.setAttribute('aria-label', 'Play video');
  playBtn.innerHTML = '<span class="video-cta-callout-play-icon"></span>';

  // Append play button to the row div so it's positioned within the aspect-ratio container
  const row = block.children[0];
  if (row) {
    row.appendChild(playBtn);
  }

  // Play button click opens the video
  if (link) {
    const videoUrl = link.href;
    playBtn.addEventListener('click', () => {
      window.open(videoUrl, '_blank');
    });
  }
}

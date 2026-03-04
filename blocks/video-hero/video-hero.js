export default function decorate(block) {
  // Get the single row with two columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  // Mark columns for styling
  cols[0].classList.add('video-hero-text');
  cols[1].classList.add('video-hero-media');

  // Style the CTA button
  const link = cols[0].querySelector('a');
  if (link) {
    link.classList.add('video-hero-cta');
  }

  // Add play overlay to video image
  const img = cols[1].querySelector('img');
  if (img) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('video-hero-image-wrapper');
    img.parentElement.replaceWith(wrapper);
    wrapper.appendChild(img);

    const playBtn = document.createElement('div');
    playBtn.classList.add('video-hero-play-btn');
    playBtn.setAttribute('aria-label', 'Play video');
    wrapper.appendChild(playBtn);
  }
}

export default function decorate(block) {
  // Get the first (only) row
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('video-hero-text');
    cols[1].classList.add('video-hero-media');

    // Find the CTA link and ensure button class
    const cta = cols[0].querySelector('a');
    if (cta) {
      cta.classList.add('video-hero-cta');
    }

    // Add play button overlay on the media column
    const img = cols[1].querySelector('img');
    if (img) {
      const wrapper = document.createElement('div');
      wrapper.classList.add('video-hero-image-wrapper');
      img.parentElement.replaceWith(wrapper);
      const pic = document.createElement('picture');
      pic.appendChild(img);
      wrapper.appendChild(pic);

      const playBtn = document.createElement('div');
      playBtn.classList.add('video-hero-play');
      playBtn.setAttribute('aria-label', 'Play video');
      playBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
      wrapper.appendChild(playBtn);
    }
  }
}

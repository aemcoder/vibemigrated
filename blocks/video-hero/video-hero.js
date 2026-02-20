export default function decorate(block) {
  // Get the single row (first child div)
  const row = block.children[0];
  if (!row) return;

  // Get the two columns
  const columns = [...row.children];
  if (columns.length < 2) return;

  const textCol = columns[0];
  const mediaCol = columns[1];

  // Add semantic classes
  row.classList.add('video-hero-row');
  textCol.classList.add('video-hero-text');
  mediaCol.classList.add('video-hero-media');

  // Style the CTA button
  const ctaLink = textCol.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('video-hero-cta');
    // Wrap in paragraph if not already
    if (ctaLink.parentElement.tagName !== 'P') {
      const p = document.createElement('p');
      ctaLink.parentElement.insertBefore(p, ctaLink);
      p.appendChild(ctaLink);
    }
  }

  // Add caption class to the bold/italic text above image
  const caption = mediaCol.querySelector('p');
  if (caption) {
    caption.classList.add('video-hero-caption');
  }

  // Add image wrapper class
  const picture = mediaCol.querySelector('picture');
  if (picture) {
    const imgWrapper = document.createElement('div');
    imgWrapper.classList.add('video-hero-img-wrapper');
    picture.parentElement.insertBefore(imgWrapper, picture);
    imgWrapper.appendChild(picture);

    // Add play button overlay
    const playBtn = document.createElement('div');
    playBtn.classList.add('video-hero-play');
    playBtn.setAttribute('aria-label', 'Play video');
    playBtn.innerHTML = '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="23" fill="rgba(0,0,0,0.5)" stroke="white" stroke-width="1.5"/><polygon points="18,14 36,24 18,34" fill="white"/></svg>';
    imgWrapper.appendChild(playBtn);
  }
}

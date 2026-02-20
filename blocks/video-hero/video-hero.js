export default function decorate(block) {
  // Get the single row with two columns
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('video-hero-text');
    cols[1].classList.add('video-hero-media');
  }

  // Style the CTA button
  const link = block.querySelector('.video-hero-text a');
  if (link) {
    link.classList.add('video-hero-cta');
  }

  // Add caption class to the bold/italic text
  const mediaCol = block.querySelector('.video-hero-media');
  if (mediaCol) {
    const caption = mediaCol.querySelector('p:first-child');
    if (caption && !caption.querySelector('picture')) {
      caption.classList.add('video-hero-caption');
    }
  }
}

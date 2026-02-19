export default function decorate(block) {
  // Get the single row of columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('video-hero-text');
    } else {
      col.classList.add('video-hero-media');
    }

    // Style the CTA button in the text column
    const links = col.querySelectorAll('a');
    links.forEach((link) => {
      // Unwrap from button containers if EDS auto-decorated
      const wrapper = link.closest('.button-container');
      if (wrapper) {
        wrapper.classList.add('video-hero-cta-wrapper');
      }
      link.classList.add('video-hero-cta');
    });
  });
}

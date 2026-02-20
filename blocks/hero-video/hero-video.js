export default function decorate(block) {
  const rows = [...block.children];

  // Row 1: Hero banner with background image + overlay text
  if (rows[0]) {
    const heroRow = rows[0];
    heroRow.classList.add('hero-video-banner');

    const cols = [...heroRow.children];
    // First column: background image
    if (cols[0]) {
      cols[0].classList.add('hero-video-banner-image');
      const img = cols[0].querySelector('img');
      if (img) {
        // Set image as background
        heroRow.style.backgroundImage = `url('${img.src}')`;
        heroRow.style.backgroundSize = 'cover';
        heroRow.style.backgroundPosition = 'center';
      }
    }
    // Second column: overlay text content
    if (cols[1]) {
      cols[1].classList.add('hero-video-banner-content');

      // Wrap button link in proper EDS structure
      const btnLinks = cols[1].querySelectorAll('a');
      btnLinks.forEach((a) => {
        a.classList.add('button', 'primary');
        const wrapper = a.closest('p');
        if (wrapper) {
          wrapper.classList.add('button-wrapper');
        }
      });
    }
  }

  // Row 2: Two-column content (text + video)
  if (rows[1]) {
    const contentRow = rows[1];
    contentRow.classList.add('hero-video-content');

    const cols = [...contentRow.children];
    // Left column: text + CTA
    if (cols[0]) {
      cols[0].classList.add('hero-video-text');

      const btnLinks = cols[0].querySelectorAll('a');
      btnLinks.forEach((a) => {
        a.classList.add('button', 'primary');
        const wrapper = a.closest('p');
        if (wrapper) {
          wrapper.classList.add('button-wrapper');
        }
      });
    }
    // Right column: video thumbnail
    if (cols[1]) {
      cols[1].classList.add('hero-video-media');
    }
  }
}

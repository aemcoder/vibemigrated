/**
 * Promo Block
 * Two-column promotional section with text/CTA and media
 */
export default function decorate(block) {
  // Get the columns
  const columns = [...block.children];

  if (columns.length > 0) {
    const row = columns[0];
    const cols = [...row.children];

    if (cols.length >= 2) {
      // Left column - content
      cols[0].classList.add('promo-content');

      // Right column - media
      cols[1].classList.add('promo-media');

      // Style any video links with play overlay
      const videoLinks = cols[1].querySelectorAll('a[href*="vid="], a[href*="youtube"], a[href*="video"]');
      videoLinks.forEach(link => {
        link.classList.add('promo-video-link');
        // Add play overlay if not already present
        if (!link.querySelector('.promo-play-overlay')) {
          const playOverlay = document.createElement('span');
          playOverlay.classList.add('promo-play-overlay');
          link.appendChild(playOverlay);
        }
      });

      // Style buttons/CTAs
      const buttons = cols[0].querySelectorAll('a');
      buttons.forEach(btn => {
        btn.classList.add('promo-button');
      });
    }
  }
}

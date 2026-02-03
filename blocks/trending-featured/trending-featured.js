export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`trending-featured-${cols.length}-cols`);

  // Process columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Check for video/image content
      const pic = col.querySelector('picture');
      const video = col.querySelector('a[href*="youtube"], a[href*="vimeo"], .video-link');

      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper) {
          picWrapper.classList.add('trending-featured-media-col');

          // Check if there's a video link overlay
          const link = col.querySelector('a');
          if (link && (link.href.includes('youtube') || link.href.includes('vimeo') || link.classList.contains('video-link'))) {
            picWrapper.classList.add('trending-featured-video');
            // Add play button overlay if not already present
            if (!col.querySelector('.play-overlay')) {
              const playOverlay = document.createElement('span');
              playOverlay.className = 'play-overlay';
              playOverlay.setAttribute('aria-label', 'Play video');
              picWrapper.appendChild(playOverlay);
            }
          }
        }
      }

      // Check for CTA buttons
      const buttons = col.querySelectorAll('a');
      buttons.forEach((btn) => {
        if (!btn.href.includes('youtube') && !btn.href.includes('vimeo')) {
          btn.classList.add('trending-featured-cta');
        }
      });
    });
  });
}

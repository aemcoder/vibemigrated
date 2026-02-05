export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`promo-cols-${cols.length}`);

  // Process each column
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Check if column contains an image
      const pic = col.querySelector('picture');
      if (pic) {
        col.classList.add('promo-image-col');
        // Check for video link
        const link = col.querySelector('a');
        if (link && (link.href.includes('youtube') || link.href.includes('vid=') || link.href.includes('video'))) {
          col.classList.add('promo-video');
          // Hide the video link visually but keep it accessible
          link.classList.add('promo-video-link');
          link.setAttribute('aria-label', 'Play video');
        }
      } else {
        col.classList.add('promo-text-col');
        // Only add button styling to links in text column (not image column)
        const buttons = col.querySelectorAll('a');
        buttons.forEach((btn) => {
          if (!btn.querySelector('picture')) {
            btn.classList.add('promo-button');
            // Wrap in button container if not already wrapped
            if (btn.parentElement.tagName === 'P') {
              btn.parentElement.classList.add('promo-button-container');
            }
          }
        });
      }
    });
  });
}

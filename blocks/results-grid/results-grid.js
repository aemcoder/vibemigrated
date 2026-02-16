export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`results-grid-${cols.length}-cols`);

  // Process each row
  [...block.children].forEach((row) => {
    row.classList.add('results-grid-row');

    [...row.children].forEach((col, index) => {
      col.classList.add('results-grid-col');

      // Check for video/image with link (video thumbnail)
      const picture = col.querySelector('picture');
      const link = col.querySelector('a');

      if (picture && link) {
        // This is a video thumbnail column
        col.classList.add('results-grid-video-col');

        // Create video wrapper with play overlay
        const videoWrapper = document.createElement('div');
        videoWrapper.className = 'results-grid-video-wrapper';

        // Move picture into wrapper
        const pictureClone = picture.cloneNode(true);
        videoWrapper.appendChild(pictureClone);

        // Create play button overlay
        const playOverlay = document.createElement('span');
        playOverlay.className = 'results-grid-play-overlay';
        playOverlay.setAttribute('aria-label', 'Play video');

        // Wrap in link if present
        if (link.href) {
          const videoLink = document.createElement('a');
          videoLink.href = link.href;
          videoLink.className = 'results-grid-video-link';
          videoLink.setAttribute('aria-label', link.getAttribute('aria-label') || 'Play video');
          videoLink.appendChild(videoWrapper);
          videoWrapper.appendChild(playOverlay);

          // Find text content before the video (not containing picture)
          const textParagraphs = [...col.querySelectorAll('p')].filter(
            (p) => !p.querySelector('picture') && !p.querySelector('a picture'),
          );

          // Clear column
          col.innerHTML = '';

          // Re-add any text content before the video
          textParagraphs.forEach((p) => {
            const textWrapper = document.createElement('div');
            textWrapper.className = 'results-grid-video-text';
            textWrapper.appendChild(p.cloneNode(true));
            col.appendChild(textWrapper);
          });

          col.appendChild(videoLink);
        }
      } else if (picture) {
        // Image-only column
        col.classList.add('results-grid-img-col');
      }

      // Check for CTA button
      const cta = col.querySelector('a.button, a:only-child');
      if (cta && !picture) {
        cta.classList.add('results-grid-cta');
        const ctaWrapper = cta.closest('p') || cta.parentElement;
        if (ctaWrapper) {
          ctaWrapper.classList.add('results-grid-cta-wrapper');
        }
      }
    });
  });
}

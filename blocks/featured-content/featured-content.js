export default function decorate(block) {
  // Get the rows from the block
  const rows = [...block.children];

  if (rows.length > 0) {
    const row = rows[0];
    const columns = [...row.children];

    if (columns.length >= 2) {
      // First column: text content
      const textColumn = columns[0];
      textColumn.classList.add('featured-content-text');

      // Find and style the CTA button
      const link = textColumn.querySelector('a');
      if (link) {
        link.classList.add('featured-content-cta');
        // Wrap in paragraph if not already
        if (link.parentElement.tagName !== 'P') {
          const p = document.createElement('p');
          p.classList.add('button-container');
          link.parentElement.insertBefore(p, link);
          p.appendChild(link);
        } else {
          link.parentElement.classList.add('button-container');
        }
      }

      // Second column: image/video
      const mediaColumn = columns[1];
      mediaColumn.classList.add('featured-content-media');

      // Find the image and wrap with decorative brackets
      const picture = mediaColumn.querySelector('picture');
      if (picture) {
        const wrapper = document.createElement('div');
        wrapper.classList.add('media-wrapper');

        // Add corner brackets
        const bracketTopLeft = document.createElement('span');
        bracketTopLeft.classList.add('bracket', 'bracket-top-left');
        const bracketTopRight = document.createElement('span');
        bracketTopRight.classList.add('bracket', 'bracket-top-right');
        const bracketBottomLeft = document.createElement('span');
        bracketBottomLeft.classList.add('bracket', 'bracket-bottom-left');
        const bracketBottomRight = document.createElement('span');
        bracketBottomRight.classList.add('bracket', 'bracket-bottom-right');

        wrapper.appendChild(bracketTopLeft);
        wrapper.appendChild(bracketTopRight);
        wrapper.appendChild(bracketBottomLeft);
        wrapper.appendChild(bracketBottomRight);

        // Check if there's a video link (play button)
        const videoLink = mediaColumn.querySelector('a[href*="vid"], a[href*="youtube"], a[href*="video"]');
        if (videoLink) {
          // Create play button overlay
          const playButton = document.createElement('div');
          playButton.classList.add('play-button');
          playButton.innerHTML = '<span class="play-icon"></span>';
          wrapper.appendChild(playButton);
        }

        picture.parentElement.insertBefore(wrapper, picture);
        wrapper.appendChild(picture);
      }
    }
  }
}

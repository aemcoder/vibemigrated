/**
 * Two Blocks - Two-column layout with text and media content
 * Supports video thumbnails with play button overlay
 */
export default function decorate(block) {
  // Process each row
  const rows = [...block.children];

  rows.forEach((row) => {
    const columns = [...row.children];

    columns.forEach((col, index) => {
      // Check for video links in the column
      const links = col.querySelectorAll('a[href*="youtube"], a[href*="youtu.be"], a[href*="vimeo"]');

      links.forEach((link) => {
        const picture = col.querySelector('picture');
        if (picture) {
          // Create video container with play button
          const videoContainer = document.createElement('div');
          videoContainer.className = 'video-container';

          // Move picture into video container
          videoContainer.appendChild(picture.cloneNode(true));

          // Create play button
          const playButton = document.createElement('div');
          playButton.className = 'play-button';
          playButton.setAttribute('role', 'button');
          playButton.setAttribute('aria-label', 'Play video');
          videoContainer.appendChild(playButton);

          // Make the container clickable
          videoContainer.addEventListener('click', () => {
            window.open(link.href, '_blank');
          });

          // Replace picture with video container
          picture.replaceWith(videoContainer);

          // Hide original link if it's just the URL
          if (link.textContent.trim() === link.href) {
            link.remove();
          }
        }
      });

      // Wrap standalone images that might be video thumbnails
      const pictures = col.querySelectorAll('picture');
      pictures.forEach((picture) => {
        const img = picture.querySelector('img');
        if (img && img.alt && img.alt.toLowerCase().includes('video')) {
          if (!picture.parentElement.classList.contains('video-container')) {
            const videoContainer = document.createElement('div');
            videoContainer.className = 'video-container';
            picture.parentNode.insertBefore(videoContainer, picture);
            videoContainer.appendChild(picture);

            const playButton = document.createElement('div');
            playButton.className = 'play-button';
            playButton.setAttribute('role', 'button');
            playButton.setAttribute('aria-label', 'Play video');
            videoContainer.appendChild(playButton);
          }
        }
      });
    });
  });
}

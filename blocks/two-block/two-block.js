export default function decorate(block) {
  // Find images in the right column and wrap them with video container
  const rows = [...block.children];

  rows.forEach((row) => {
    const columns = [...row.children];
    if (columns.length >= 2) {
      const rightCol = columns[1];

      // Find pictures in the right column
      const pictures = rightCol.querySelectorAll('picture');
      pictures.forEach((picture) => {
        // Check if already wrapped
        if (picture.parentElement.classList.contains('video-container')) return;

        // Create video container
        const container = document.createElement('div');
        container.classList.add('video-container');

        // Create play overlay
        const playOverlay = document.createElement('div');
        playOverlay.classList.add('play-overlay');

        // Wrap the picture
        picture.parentElement.insertBefore(container, picture);
        container.appendChild(picture);
        container.appendChild(playOverlay);
      });
    }
  });
}


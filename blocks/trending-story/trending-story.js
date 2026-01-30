export default function decorate(block) {
  // Get the row (first level div)
  const row = block.querySelector(':scope > div');
  if (!row) return;

  // Get the columns (second level divs)
  const columns = [...row.children];

  // Find the media column (the one with a picture)
  columns.forEach((col) => {
    const pic = col.querySelector('picture');
    if (pic) {
      // Get the picture's parent p element for positioning
      const picWrapper = pic.closest('p') || pic.parentElement;

      // Check if there's a video link (YouTube, Vimeo, etc.)
      const videoLink = col.querySelector('a[href*="youtube"], a[href*="youtu.be"], a[href*="vimeo"]');
      if (videoLink) {
        // Add play button overlay
        const playButton = document.createElement('div');
        playButton.className = 'trending-story-play-button';
        playButton.innerHTML = '<span class="play-icon"></span>';

        // Insert play button inside the picture wrapper
        picWrapper.appendChild(playButton);

        // Make the play button clickable
        playButton.addEventListener('click', () => {
          window.open(videoLink.href, '_blank');
        });
      }
    }
  });
}

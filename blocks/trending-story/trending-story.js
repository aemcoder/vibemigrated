/**
 * Trending Story Block
 * Two-column layout with heading + CTA on left, video thumbnail on right
 */
export default function decorate(block) {
  // Get the row and columns
  const row = block.firstElementChild;
  if (!row) return;

  const columns = [...row.children];
  if (columns.length < 2) return;

  const [textCol, mediaCol] = columns;

  // Add semantic classes
  textCol.classList.add('trending-story-content');
  mediaCol.classList.add('trending-story-media');

  // Process the CTA button in text column
  const link = textCol.querySelector('a');
  if (link) {
    link.classList.add('trending-story-cta');
    // Wrap in button container for styling
    const btnWrapper = document.createElement('div');
    btnWrapper.classList.add('trending-story-cta-wrapper');
    link.parentNode.insertBefore(btnWrapper, link);
    btnWrapper.appendChild(link);
  }

  // Process the media column for video thumbnail
  const picture = mediaCol.querySelector('picture');
  if (picture) {
    const videoWrapper = document.createElement('div');
    videoWrapper.classList.add('trending-story-video-wrapper');

    // Create play button overlay
    const playBtn = document.createElement('span');
    playBtn.classList.add('trending-story-play-btn');
    playBtn.setAttribute('aria-label', 'Play video');

    picture.parentNode.insertBefore(videoWrapper, picture);
    videoWrapper.appendChild(picture);
    videoWrapper.appendChild(playBtn);
  }
}

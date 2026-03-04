export default function decorate(block) {
  // Get the single row with two columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  if (columns.length < 2) return;

  const textCol = columns[0];
  const videoCol = columns[1];

  // Add semantic classes
  textCol.classList.add('video-hero-text');
  videoCol.classList.add('video-hero-media');

  // Handle video: find YouTube link and poster image
  const videoLink = videoCol.querySelector('a[href*="youtube"]');
  const img = videoCol.querySelector('img');

  if (img && videoLink) {
    const videoUrl = videoLink.href;
    // Extract YouTube video ID
    const match = videoUrl.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    const videoId = match ? match[1] : null;

    // Create video container with poster + play overlay
    const videoContainer = document.createElement('div');
    videoContainer.classList.add('video-hero-player');

    // Move image into container
    const posterWrapper = document.createElement('div');
    posterWrapper.classList.add('video-hero-poster');
    posterWrapper.appendChild(img);

    // Create play button overlay
    const playBtn = document.createElement('button');
    playBtn.classList.add('video-hero-play');
    playBtn.setAttribute('aria-label', 'Play video');
    playBtn.innerHTML = '<span class="video-hero-play-icon"></span>';
    posterWrapper.appendChild(playBtn);

    videoContainer.appendChild(posterWrapper);

    // Clear video column and add new structure
    videoCol.textContent = '';
    videoCol.appendChild(videoContainer);

    // Handle play click - embed YouTube iframe
    if (videoId) {
      const handlePlay = () => {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('allow', 'autoplay; encrypted-media');
        iframe.title = img.alt || 'Video';
        videoContainer.textContent = '';
        videoContainer.appendChild(iframe);
      };
      playBtn.addEventListener('click', handlePlay);
      posterWrapper.style.cursor = 'pointer';
      posterWrapper.addEventListener('click', handlePlay);
    }
  } else if (videoLink) {
    // No poster image, just remove bare link
    videoLink.remove();
  }

  // Style the CTA button
  const ctaLink = textCol.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('video-hero-cta');
    // Add arrow span
    const arrow = document.createElement('span');
    arrow.classList.add('video-hero-cta-arrow');
    arrow.textContent = '›';
    ctaLink.appendChild(arrow);
  }
}

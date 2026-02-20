export default function decorate(block) {
  // Process each row in the block
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('content-block-1-row');
    // Process each column in the row
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('content-block-1-col');

      // Check for video links and convert to embedded iframes
      const link = col.querySelector('a[href*="youtube.com/embed"]');
      if (link) {
        const videoUrl = link.href;
        const wrapper = document.createElement('div');
        wrapper.classList.add('content-block-1-video-wrapper');
        const iframe = document.createElement('iframe');
        iframe.src = videoUrl;
        iframe.setAttribute('title', 'YouTube video');
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('loading', 'lazy');
        wrapper.appendChild(iframe);
        // Replace the paragraph containing the link
        const parent = link.closest('p') || link.parentElement;
        parent.replaceWith(wrapper);
      }

      // Wrap images in a container
      const pic = col.querySelector('picture');
      if (pic) {
        const imgWrapper = document.createElement('div');
        imgWrapper.classList.add('content-block-1-image-wrapper');
        pic.parentElement.insertBefore(imgWrapper, pic);
        imgWrapper.appendChild(pic);
      }
    });
  });
}

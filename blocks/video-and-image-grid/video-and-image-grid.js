export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`grid-${cols.length}-cols`);

  // Process each column
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Handle video links (YouTube)
      const link = col.querySelector('a[href*="youtube.com"], a[href*="youtu.be"]');
      if (link) {
        const url = new URL(link.href);
        let videoId = '';
        if (url.hostname.includes('youtube.com')) {
          videoId = url.searchParams.get('v') || url.pathname.split('/').pop();
        } else if (url.hostname.includes('youtu.be')) {
          videoId = url.pathname.slice(1);
        }
        if (videoId) {
          const wrapper = document.createElement('div');
          wrapper.className = 'video-wrapper';
          const iframe = document.createElement('iframe');
          iframe.src = `https://www.youtube.com/embed/${videoId}`;
          iframe.setAttribute('title', 'YouTube video');
          iframe.setAttribute('frameborder', '0');
          iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
          iframe.setAttribute('allowfullscreen', '');
          wrapper.append(iframe);
          col.textContent = '';
          col.append(wrapper);
          col.classList.add('video-col');
        }
      }

      // Handle image columns
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('img-col');
        }
        col.classList.add('image-col');
      }
    });
  });
}

export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`content-section-${cols.length}-cols`);

  // Process each column
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Handle YouTube links - convert to embeds
      const links = col.querySelectorAll('a[href*="youtube.com"], a[href*="youtu.be"]');
      links.forEach((link) => {
        let videoId = '';
        const url = new URL(link.href);
        if (url.hostname.includes('youtu.be')) {
          videoId = url.pathname.slice(1);
        } else {
          videoId = url.searchParams.get('v');
        }
        if (videoId) {
          const wrapper = document.createElement('div');
          wrapper.className = 'content-section-video-wrapper';
          wrapper.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
          const parent = link.closest('p') || link.parentElement;
          parent.replaceWith(wrapper);
        }
      });

      // Mark image-only columns
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('content-section-img-col');
        }
      }
    });
  });
}

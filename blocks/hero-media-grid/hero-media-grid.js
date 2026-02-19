export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`hero-media-grid-${cols.length}-cols`);

  // Setup media columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Mark image-only columns
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('hero-media-grid-img-col');
        }
      }

      // Mark video/iframe columns
      const iframe = col.querySelector('iframe');
      if (iframe) {
        const iframeWrapper = iframe.closest('div') || col;
        iframeWrapper.classList.add('hero-media-grid-video-col');

        // Wrap iframe in responsive container if not already wrapped
        if (!iframe.parentElement.classList.contains('hero-media-grid-video-wrapper')) {
          const wrapper = document.createElement('div');
          wrapper.classList.add('hero-media-grid-video-wrapper');
          iframe.parentElement.insertBefore(wrapper, iframe);
          wrapper.appendChild(iframe);
        }
      }
    });
  });
}

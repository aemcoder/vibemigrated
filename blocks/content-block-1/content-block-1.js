export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`content-block-1-${cols.length}-cols`);

  // Process each row's columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Handle picture columns
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('content-block-1-img-col');
        }
      }

      // Handle iframe embeds (YouTube, etc.)
      const iframe = col.querySelector('iframe');
      if (iframe) {
        const iframeWrapper = iframe.closest('div') || col;
        iframeWrapper.classList.add('content-block-1-video-col');

        // Wrap iframe in responsive container if not already wrapped
        if (!iframe.parentElement.classList.contains('video-embed')) {
          const wrapper = document.createElement('div');
          wrapper.classList.add('video-embed');
          iframe.parentElement.insertBefore(wrapper, iframe);
          wrapper.appendChild(iframe);
        }
      }
    });
  });
}

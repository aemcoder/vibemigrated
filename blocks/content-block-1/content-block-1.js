export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`content-block-1-${cols.length}-cols`);

  // setup image columns and iframe columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('content-block-1-img-col');
        }
      }

      const iframe = col.querySelector('iframe');
      if (iframe) {
        const iframeWrapper = iframe.closest('div');
        if (iframeWrapper) {
          iframeWrapper.classList.add('content-block-1-video-col');
        }
      }
    });
  });
}

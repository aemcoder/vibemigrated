export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`video-columns-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // Mark image/video columns
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('video-columns-img-col');
        }
      }

      // Style CTA links as buttons
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        const parent = link.parentElement;
        if (parent && parent.tagName === 'P') {
          parent.classList.add('video-columns-button-wrapper');
        }
      });
    });
  });
}

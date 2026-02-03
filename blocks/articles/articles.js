export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`articles-${cols.length}-cols`);

  // setup image columns and content columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is only content in column
          picWrapper.classList.add('articles-img-col');
        }
      } else {
        // Text content column
        col.classList.add('articles-text-col');
      }

      // Style buttons
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        const parent = link.parentElement;
        if (parent && parent.tagName === 'P' && parent.children.length === 1) {
          link.classList.add('articles-cta');
          parent.classList.add('articles-cta-wrapper');
        }
      });
    });
  });
}

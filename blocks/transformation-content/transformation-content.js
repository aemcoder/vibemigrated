export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`transformation-content-${cols.length}-cols`);

  // setup image columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('transformation-content-img-col');
        }
      }
    });
  });
}

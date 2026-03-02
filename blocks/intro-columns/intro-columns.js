export default function decorate(block) {
  const cols = [...block.children];
  block.classList.add(`intro-columns-${cols.length}-cols`);

  cols.forEach((row) => {
    [...row.children].forEach((col) => {
      // Wrap content in a semantic container
      const pic = col.querySelector('picture');
      if (pic) {
        col.classList.add('intro-columns-image-col');
      } else {
        col.classList.add('intro-columns-text-col');
      }
    });
  });
}

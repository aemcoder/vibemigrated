export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    row.classList.add('image-grid-row');

    const columns = [...row.children];
    block.classList.add(`image-grid-${columns.length}-cols`);

    columns.forEach((col) => {
      col.classList.add('image-grid-item');

      const pic = col.querySelector('picture');
      if (pic) {
        const picParent = pic.closest('p');
        if (picParent) {
          picParent.classList.add('image-grid-img-wrapper');
        }
      }
    });
  });
}

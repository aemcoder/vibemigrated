export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Check if the column contains only an image/picture
      const pic = col.querySelector('picture');
      if (pic && col.children.length === 1) {
        col.classList.add('feature-columns-image');
      } else {
        col.classList.add('feature-columns-text');
      }
    });
  });
}

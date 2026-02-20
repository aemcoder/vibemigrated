export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Check if column contains only an image
      const pic = col.querySelector('picture');
      if (pic && col.children.length === 1) {
        col.classList.add('content-block-2-image');
      }
    });
  });
}

export default function decorate(block) {
  const cols = [...block.children];
  cols.forEach((row) => {
    row.classList.add('video-columns-row');
    [...row.children].forEach((col, i) => {
      col.classList.add('video-columns-col');
      if (i === 0) col.classList.add('video-columns-text');
      if (i === 1) col.classList.add('video-columns-media');

      // Unwrap any nested divs that just wrap content
      const pic = col.querySelector('picture');
      if (pic) {
        const img = pic.querySelector('img');
        if (img) {
          col.classList.add('video-columns-media');
        }
      }
    });
  });
}

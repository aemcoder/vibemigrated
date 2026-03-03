export default function decorate(block) {
  // Get the single row with two columns
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  cols.forEach((col, i) => {
    if (i === 0) {
      col.classList.add('video-hero-content');
    } else {
      col.classList.add('video-hero-media');
    }
  });
}

export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  cols.forEach((col) => {
    const img = col.querySelector('img');
    if (img) {
      col.classList.add('review-image-media');
    } else {
      col.classList.add('review-image-content');
    }
  });
}

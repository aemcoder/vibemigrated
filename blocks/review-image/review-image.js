export default function decorate(block) {
  // Get the single row with two columns: text and image
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('review-image-text');
    cols[1].classList.add('review-image-media');
  }
}

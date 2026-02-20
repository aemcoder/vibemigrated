export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  const imageCol = cols[0];
  const textCol = cols[1];

  // Mark columns for styling
  imageCol.classList.add('review-image-media');
  textCol.classList.add('review-image-content');

  // Ensure image gets background treatment
  const img = imageCol.querySelector('img');
  if (img) {
    img.setAttribute('loading', 'eager');
  }
}

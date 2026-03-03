export default function decorate(block) {
  // Get the single row with two columns: text content and media
  const rows = [...block.children];
  if (rows.length < 1) return;

  const row = rows[0];
  const cols = [...row.children];

  // First column is text content, second is media/background
  if (cols.length >= 2) {
    cols[0].classList.add('review-content-text');
    cols[1].classList.add('review-content-media');

    // Move media image to background position
    const img = cols[1].querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }
}

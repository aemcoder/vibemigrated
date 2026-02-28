export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('profile-card-row');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('profile-card-image');
      cols[1].classList.add('profile-card-content');

      // Wrap subtitle (first p) in a span for styling
      const paragraphs = cols[1].querySelectorAll('p');
      if (paragraphs.length >= 1) {
        paragraphs[0].classList.add('profile-card-subtitle');
      }
      if (paragraphs.length >= 2) {
        paragraphs[1].classList.add('profile-card-quote');
      }
    }
  });
}

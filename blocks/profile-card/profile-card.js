export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('profile-card-item');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('profile-card-image');
      cols[1].classList.add('profile-card-content');

      // Find the paragraphs in content column
      const paragraphs = cols[1].querySelectorAll('p');
      if (paragraphs.length >= 1) {
        // First paragraph with <strong> is the name
        const nameP = cols[1].querySelector('p strong');
        if (nameP) {
          nameP.closest('p').classList.add('profile-card-name');
        }
      }
      if (paragraphs.length >= 2) {
        // Second paragraph is the role/subtitle
        paragraphs[1].classList.add('profile-card-role');
      }
      if (paragraphs.length >= 3) {
        // Third paragraph is the quote
        paragraphs[2].classList.add('profile-card-quote');
      }
    }
  });

  // Show only first card by default (tab behavior)
  if (rows.length > 0) {
    rows.forEach((row, index) => {
      if (index > 0) {
        row.style.display = 'none';
      }
    });
  }
}

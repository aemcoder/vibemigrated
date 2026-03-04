export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('feature-text-row');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('feature-text-content');
      cols[1].classList.add('feature-text-media');
    }
  });

  // Style CTA links as buttons
  block.querySelectorAll('a').forEach((a) => {
    const parent = a.closest('p');
    if (parent) {
      parent.classList.add('feature-text-cta');
    }
  });
}

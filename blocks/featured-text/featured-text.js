export default function decorate(block) {
  // Add semantic classes for two-column layout
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('featured-text-row');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('featured-text-content');
      cols[1].classList.add('featured-text-media');
    }
  }

  // Style the CTA link with arrow indicator
  const cta = block.querySelector('a');
  if (cta) {
    cta.classList.add('featured-text-cta');
  }
}

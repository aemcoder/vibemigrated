export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('transformation-cards-row');
    const cols = [...row.children];
    cols.forEach((col, index) => {
      if (index === 0) {
        col.classList.add('transformation-cards-text');
      } else {
        col.classList.add('transformation-cards-media');
      }
    });
  });

  // Style CTA buttons with arrow indicator
  block.querySelectorAll('a').forEach((link) => {
    const wrapper = link.closest('p');
    if (wrapper) {
      wrapper.classList.add('transformation-cards-cta');
    }
    link.classList.add('transformation-cards-button');
    // Add arrow after text
    const arrow = document.createElement('span');
    arrow.classList.add('transformation-cards-arrow');
    arrow.textContent = '›';
    link.append(arrow);
  });
}

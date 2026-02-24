export default function decorate(block) {
  // Each row becomes a column in the highlight layout
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('highlight-columns-item');
    // The inner div wraps heading + paragraph
    const inner = row.querySelector(':scope > div');
    if (inner) {
      inner.classList.add('highlight-columns-content');
    }
  });
}

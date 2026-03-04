export default function decorate(block) {
  // Get the single row (first child div)
  const row = block.children[0];
  if (!row) return;

  // Add row class for flex layout
  row.classList.add('footer-links-row');

  // Process columns
  const columns = [...row.children];
  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('footer-links-logo');
    } else if (index === 1) {
      col.classList.add('footer-links-nav');
      // Hide the heading (used as semantic label only)
      const heading = col.querySelector('h4');
      if (heading) {
        heading.classList.add('sr-only');
      }
      // Make the list horizontal
      const list = col.querySelector('ul');
      if (list) {
        list.classList.add('footer-links-list');
      }
    } else if (index === 2) {
      col.classList.add('footer-links-copyright');
    }
  });
}

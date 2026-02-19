export default function decorate(block) {
  // Get the single row
  const row = block.children[0];
  if (!row) return;

  const columns = [...row.children];

  // Add semantic classes
  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('footer-columns-logo');
    } else {
      col.classList.add('footer-columns-nav');
    }

    // Style category headings
    const heading = col.querySelector('h3');
    if (heading) {
      heading.classList.add('footer-columns-heading');
    }

    // Style link lists
    const list = col.querySelector('ul');
    if (list) {
      list.classList.add('footer-columns-links');
    }
  });
}

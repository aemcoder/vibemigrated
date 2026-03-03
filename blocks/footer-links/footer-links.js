export default function decorate(block) {
  // Each direct child div is a row; each row's children are columns
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('footer-links-col');
      // Style category headings as eyebrow labels
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('footer-links-category');
      }
      // Style list items
      const list = col.querySelector('ul');
      if (list) {
        list.classList.add('footer-links-list');
      }
    });
  });
}

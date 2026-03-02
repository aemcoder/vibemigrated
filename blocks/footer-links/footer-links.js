export default function decorate(block) {
  // Each row is a group of link columns
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('footer-links-col');
      // Style the heading
      const heading = col.querySelector('h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('footer-links-heading');
      }
      // Style the list
      const list = col.querySelector('ul');
      if (list) {
        list.classList.add('footer-links-list');
        [...list.children].forEach((li) => {
          li.classList.add('footer-links-item');
        });
      }
    });
  });
}

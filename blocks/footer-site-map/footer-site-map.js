export default function decorate(block) {
  // Each row in the block table becomes a link column
  const rows = [...block.children];

  rows.forEach((row) => {
    row.classList.add('footer-site-map-column');
    const cells = [...row.children];

    cells.forEach((cell) => {
      // Find headings and style them
      const heading = cell.querySelector('h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('footer-site-map-heading');
      }

      // Find lists and ensure clean styling
      const lists = cell.querySelectorAll('ul');
      lists.forEach((list) => {
        list.classList.add('footer-site-map-list');
      });
    });
  });
}

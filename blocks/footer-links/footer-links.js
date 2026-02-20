export default function decorate(block) {
  // Each row in the block represents a link column group
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-column');
    // First element in each column may be a heading (category label)
    const firstChild = row.querySelector(':scope > div:first-child');
    if (firstChild) {
      const heading = firstChild.querySelector('h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('footer-links-heading');
      }
    }
    // Style list items
    const links = row.querySelectorAll('ul li a');
    links.forEach((link) => {
      link.classList.add('footer-links-link');
    });
  });

  // Check if first column is a logo column (has an image, no list)
  const firstRow = rows[0];
  if (firstRow) {
    const img = firstRow.querySelector('img');
    const list = firstRow.querySelector('ul');
    if (img && !list) {
      firstRow.classList.add('footer-links-logo');
    }
  }
}

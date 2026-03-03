export default function decorate(block) {
  // Get all child divs (the single row with columns)
  const row = block.children[0];
  if (!row) return;

  const columns = [...row.children];

  // Wrap content structure
  row.classList.add('footer-links-row');

  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('footer-links-logo');
    } else {
      col.classList.add('footer-links-column');
    }

    // Style eyebrow paragraphs
    const eyebrows = col.querySelectorAll('p');
    eyebrows.forEach((p) => {
      if (p.nextElementSibling && p.nextElementSibling.tagName === 'UL') {
        p.classList.add('footer-links-eyebrow');
      }
    });

    // Style link lists
    const lists = col.querySelectorAll('ul');
    lists.forEach((ul) => {
      ul.classList.add('footer-links-list');
    });
  });
}

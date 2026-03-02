export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  cols.forEach((col, i) => {
    if (i === 0) col.classList.add('footer-utilities-logo');
    if (i === 1) col.classList.add('footer-utilities-links');
    if (i === 2) col.classList.add('footer-utilities-copyright');
  });

  // Hide the h4 visually (it's for screen readers only)
  const heading = block.querySelector('h4');
  if (heading) {
    heading.classList.add('sr-only');
  }

  // Make the links list horizontal
  const list = block.querySelector('ul');
  if (list) {
    list.classList.add('footer-utilities-link-list');
  }
}

export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('featured-sections-row');

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('featured-sections-image');
    cols[1].classList.add('featured-sections-content');

    // Style the image
    const img = cols[0].querySelector('img');
    if (img) {
      img.classList.add('featured-sections-cover');
    }

    // Identify breadcrumb, heading, and meta sections
    const content = cols[1];
    const children = [...content.children];

    children.forEach((child) => {
      if (child.tagName === 'H2') {
        child.classList.add('featured-sections-heading');
      } else if (child.querySelector('a')) {
        child.classList.add('featured-sections-breadcrumb');
      } else {
        child.classList.add('featured-sections-meta');
      }
    });
  }
}

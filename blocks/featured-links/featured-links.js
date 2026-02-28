export default function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols[0]) cols[0].classList.add('featured-links-image');
  if (cols[1]) cols[1].classList.add('featured-links-content');

  // Ensure cover image styling
  const img = block.querySelector('.featured-links-image img');
  if (img) {
    img.classList.add('featured-links-cover');
  }

  // Add semantic classes to breadcrumb links
  const breadcrumb = block.querySelector('.breadcrumb');
  if (breadcrumb) {
    const links = breadcrumb.querySelectorAll('a');
    links.forEach((link, i) => {
      if (i > 0) link.classList.add('breadcrumb-secondary');
    });
  }
}

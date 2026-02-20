export default function decorate(block) {
  const items = [...block.children];
  items.forEach((item, index) => {
    item.classList.add('featured-content-item');
    item.classList.add(`featured-content-item-${index + 1}`);

    const cols = [...item.children];

    // First column: image
    if (cols[0]) {
      cols[0].classList.add('featured-content-image');
    }

    // Second column: text/body
    if (cols[1]) {
      cols[1].classList.add('featured-content-body');
    }

    // Optimize images
    const img = item.querySelector('img');
    if (img) {
      img.loading = index < 2 ? 'eager' : 'lazy';
    }
  });
}

export default function decorate(block) {
  // Each row in the block table becomes a logo item
  const items = [...block.children];
  items.forEach((item) => {
    item.classList.add('logo-carousel-item');
    // Ensure images have proper alt text
    const img = item.querySelector('img');
    if (img && !img.alt) {
      img.alt = 'Brand Logo';
    }
  });
}

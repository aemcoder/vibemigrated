export default function decorate(block) {
  // Flatten row/column structure into a flat grid of items
  const items = [...block.querySelectorAll(':scope > div > div')];
  block.innerHTML = '';
  items.forEach((item) => {
    item.classList.add('image-grid-item');
    block.appendChild(item);
  });
}

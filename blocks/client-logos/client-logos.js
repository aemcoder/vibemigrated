export default function decorate(block) {
  // Each row in the block table is a logo item with a single image
  const items = [...block.children];
  const wrapper = document.createElement('div');
  wrapper.className = 'client-logos-strip';

  items.forEach((row) => {
    const img = row.querySelector('img');
    if (img) {
      const logoItem = document.createElement('div');
      logoItem.className = 'client-logos-item';
      logoItem.appendChild(img);
      wrapper.appendChild(logoItem);
    }
  });

  block.textContent = '';
  block.appendChild(wrapper);
}

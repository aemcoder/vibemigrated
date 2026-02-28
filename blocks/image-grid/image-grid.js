export default function decorate(block) {
  // Extract all images and flatten EDS row/column wrappers
  // into a clean grid structure
  const images = [...block.querySelectorAll('img')];
  block.innerHTML = '';

  images.forEach((img) => {
    const item = document.createElement('div');
    item.className = 'image-grid-item';
    img.setAttribute('loading', 'lazy');
    item.appendChild(img);
    block.appendChild(item);
  });
}

export default function decorate(block) {
  // Optimize images for the grid layout
  const images = block.querySelectorAll('img');
  images.forEach((img) => {
    img.setAttribute('loading', 'lazy');
    // Ensure square aspect ratio display
    const parent = img.closest('picture');
    if (parent) {
      parent.parentElement.classList.add('image-grid-item');
    }
  });
}

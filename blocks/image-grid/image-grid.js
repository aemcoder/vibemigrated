export default function decorate(block) {
  // Optimize images for eager loading since this is a visual grid
  const images = block.querySelectorAll('img');
  images.forEach((img) => {
    img.setAttribute('loading', 'lazy');
  });
}

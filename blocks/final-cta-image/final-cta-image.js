export default function decorate(block) {
  // Find the image in the block
  const picture = block.querySelector('picture');
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }

  // Unwrap unnecessary paragraph wrappers for cleaner structure
  const paragraphs = block.querySelectorAll('p');
  paragraphs.forEach((p) => {
    const pic = p.querySelector('picture');
    if (pic && p.parentNode) {
      p.parentNode.replaceChild(pic, p);
    }
  });
}

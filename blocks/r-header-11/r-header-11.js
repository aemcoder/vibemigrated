export default function decorate(block) {
  // Find the picture element and convert to background image
  const picture = block.querySelector('picture');
  const img = picture?.querySelector('img');

  if (img) {
    // Get image source
    const imgSrc = img.currentSrc || img.src;

    // Set as background image on the block
    block.style.backgroundImage = `url('${imgSrc}')`;
    block.style.backgroundSize = 'cover';
    block.style.backgroundPosition = 'center right';

    // Remove the picture element since we're using background
    picture.remove();
  }

  // Find the heading and move it directly to the block for absolute positioning
  const heading = block.querySelector('h1, h2, h3');
  if (heading) {
    // Clone and append to block root
    const headingClone = heading.cloneNode(true);
    heading.remove();
    block.appendChild(headingClone);
  }

  // Remove empty inner divs
  const innerDivs = block.querySelectorAll(':scope > div');
  innerDivs.forEach(div => {
    if (div.textContent.trim() === '') {
      div.remove();
    }
  });
}

export default function decorate(block) {
  // Get the single row/cell content
  const row = block.querySelector(':scope > div');
  const cell = row?.querySelector(':scope > div');
  if (!cell) return;

  // Find the image and promote it to background
  const picture = cell.querySelector('picture');
  if (picture) {
    picture.classList.add('fresh-looks-bg');
    const img = picture.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }

  // Wrap remaining text content
  const content = document.createElement('div');
  content.classList.add('fresh-looks-content');

  // Move all non-picture children into the content wrapper
  [...cell.children].forEach((child) => {
    if (!child.matches('picture') && !child.querySelector('picture')) {
      content.appendChild(child);
    }
  });

  cell.appendChild(content);

  // Style the CTA button
  const link = content.querySelector('a');
  if (link) {
    link.classList.add('button', 'fresh-looks-cta');
    const wrapper = link.closest('p');
    if (wrapper) {
      wrapper.classList.add('button-wrapper');
    }
  }
}

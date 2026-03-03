export default function decorate(block) {
  // Get the first (and only) row
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const col = row.querySelector(':scope > div');
  if (!col) return;

  // Find the picture element and ensure it's a direct child (not wrapped in <p>)
  const picture = col.querySelector('picture');
  if (picture) {
    const picParent = picture.parentElement;
    if (picParent && picParent.tagName === 'P') {
      picParent.replaceWith(picture);
    }
  }

  // Wrap non-picture content in a content container
  const contentWrapper = document.createElement('div');
  contentWrapper.classList.add('hero-content');

  [...col.children].forEach((child) => {
    if (child.tagName !== 'PICTURE') {
      contentWrapper.appendChild(child);
    }
  });

  col.appendChild(contentWrapper);
}

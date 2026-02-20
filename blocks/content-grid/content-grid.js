export default function decorate(block) {
  const items = [...block.children];
  const gridNames = ['quote', 'presentations', 'pipeline', 'cell-therapy', 'discovery', 'sustainability', 'media'];

  items.forEach((item, index) => {
    item.classList.add('content-grid-item');
    if (gridNames[index]) {
      item.classList.add(`content-grid-item--${gridNames[index]}`);
    }

    const columns = [...item.children];
    if (columns[0]) {
      columns[0].classList.add('content-grid-item-image');
      const img = columns[0].querySelector('img');
      if (img) {
        // Use the image as a background for overlay items
        const overlayItems = ['quote', 'presentations', 'cell-therapy', 'discovery', 'sustainability', 'media'];
        if (overlayItems.includes(gridNames[index])) {
          item.style.backgroundImage = `url(${img.src})`;
          item.classList.add('content-grid-item--has-bg');
          columns[0].remove();
        }
      }
    }
    if (columns[1]) {
      columns[1].classList.add('content-grid-item-body');
    }
    // For items with no image column removed, re-tag the remaining child
    const remaining = [...item.children];
    if (remaining.length === 1 && !remaining[0].classList.contains('content-grid-item-body')) {
      remaining[0].classList.add('content-grid-item-body');
    }
  });
}

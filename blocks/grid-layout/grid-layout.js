export default function decorate(block) {
  const items = [...block.children];

  items.forEach((item, index) => {
    item.classList.add('grid-layout-item', `grid-layout-item-${index + 1}`);

    const cols = [...item.children];
    const imageCol = cols[0];
    const contentCol = cols[1];

    // Convert image to background-image on the item
    const pic = imageCol?.querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) {
        item.style.backgroundImage = `url(${img.currentSrc || img.src})`;
      }
      imageCol.remove();
    } else if (imageCol && !imageCol.textContent.trim() && contentCol) {
      // Empty image column — remove it
      imageCol.remove();
    }

    // Mark the remaining content column
    const remaining = [...item.children];
    if (remaining.length > 0) {
      remaining[remaining.length - 1].classList.add('item-content');
    }
  });
}

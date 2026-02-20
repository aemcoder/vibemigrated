export default function decorate(block) {
  const items = [...block.children];
  items.forEach((item, index) => {
    item.classList.add('content-grid-item', `content-grid-item-${index}`);

    // Find the image column and text column
    const cols = [...item.children];
    if (cols.length >= 2) {
      cols[0].classList.add('content-grid-item-image');
      cols[1].classList.add('content-grid-item-body');
    } else if (cols.length === 1) {
      cols[0].classList.add('content-grid-item-body');
    }

    // Convert image to background
    const pic = item.querySelector('picture');
    if (pic) {
      const img = pic.querySelector('img');
      if (img) {
        const src = img.currentSrc || img.src;
        item.style.backgroundImage = `url('${src}')`;
        item.classList.add('has-bg-image');
        pic.remove();
      }
    }

    // Style CTA links as buttons
    item.querySelectorAll('a').forEach((a) => {
      const parentP = a.closest('p');
      if (parentP && parentP.children.length === 1 && parentP.querySelector('a')) {
        parentP.classList.add('button-container');
        a.classList.add('button');
      }
    });
  });
}

export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('content-grid-item');
    const cols = [...row.children];

    if (cols[0]) {
      cols[0].classList.add('content-grid-item-image');
      const img = cols[0].querySelector('img');
      if (img && index !== 0) {
        // Use image as background for all cards except the quote card (first item)
        cols[0].style.backgroundImage = `url(${img.src})`;
        cols[0].style.backgroundSize = 'cover';
        cols[0].style.backgroundPosition = 'center';
      }
    }
    if (cols[1]) {
      cols[1].classList.add('content-grid-item-content');
    }
  });
}

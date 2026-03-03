export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add(`item-${index + 1}`);
    const cols = [...row.children];

    if (index === 0) {
      // Quote panel: image left + text right
      row.classList.add('item-quote');
      if (cols[0]) cols[0].classList.add('item-image');
      if (cols[1]) cols[1].classList.add('item-content');
    } else if (index === 2) {
      // Stats panel: no image, colored background
      row.classList.add('item-stats');
      if (cols[1]) cols[1].classList.add('item-content');
    } else {
      // Image card with overlay text
      row.classList.add('item-card');
      if (cols[0]) cols[0].classList.add('item-image');
      if (cols[1]) cols[1].classList.add('item-overlay');
    }

    // Make all images fill their containers
    const imgs = row.querySelectorAll('img');
    imgs.forEach((img) => {
      img.loading = 'eager';
    });
  });
}

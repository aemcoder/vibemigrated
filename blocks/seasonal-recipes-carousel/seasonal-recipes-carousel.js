export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('seasonal-recipes-carousel-row');
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length >= 2) {
      cols[0].classList.add('seasonal-recipes-carousel-image');
      cols[1].classList.add('seasonal-recipes-carousel-content');
    }
  }
}

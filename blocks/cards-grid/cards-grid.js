export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row, index) => {
    row.classList.add('cards-grid-card');
    row.dataset.cell = index;
    const cols = [...row.children];
    cols.forEach((col) => {
      // Find images and wrap them properly
      const img = col.querySelector('picture img');
      if (img) {
        col.classList.add('cards-grid-card-image');
        img.setAttribute('loading', 'eager');
      } else if (col.textContent.trim()) {
        col.classList.add('cards-grid-card-body');
      }
    });
  });
}

export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cells = [...row.children];
    const cell = cells[0];
    if (!cell) return;

    // Find the image and set as background
    const picture = cell.querySelector('picture');
    const img = picture?.querySelector('img');
    if (picture && img) {
      row.style.backgroundImage = `url('${img.src}')`;
      row.classList.add('carousel-slide');
      picture.closest('p')?.remove();
    }

    // Wrap remaining content in an overlay container
    const overlay = document.createElement('div');
    overlay.classList.add('carousel-slide-overlay');

    // Move remaining children to overlay
    while (cell.firstChild) {
      overlay.appendChild(cell.firstChild);
    }
    cell.appendChild(overlay);

    // Style buttons
    const buttons = cell.querySelectorAll('a');
    buttons.forEach((btn) => {
      btn.classList.add('carousel-button');
      const wrapper = btn.closest('p');
      if (wrapper) {
        wrapper.classList.add('carousel-button-wrapper');
      }
    });
  });
}

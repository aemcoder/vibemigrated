export default function decorate(block) {
  /* make each card row clickable if it contains a link */
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    const link = row.querySelector('a');
    if (link) {
      row.style.cursor = 'pointer';
      row.addEventListener('click', () => {
        link.click();
      });
    }

    /* wrap image in a figure for semantic styling */
    const img = row.querySelector('picture');
    if (img) {
      const figure = document.createElement('figure');
      figure.className = 'promotion-cards-image';
      img.parentElement.replaceChild(figure, img);
      figure.append(img);
    }

    /* mark the text column */
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length > 1) {
      cols[0].classList.add('promotion-cards-card-image');
      cols[1].classList.add('promotion-cards-card-body');
    }
  });
}

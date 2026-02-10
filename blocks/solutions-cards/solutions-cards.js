export default function decorate(block) {
  /* Process each card row */
  [...block.children].forEach((row) => {
    row.classList.add('solutions-card');

    /* Find the image and content cells */
    const cells = [...row.children];
    if (cells.length >= 2) {
      const [imageCell, contentCell] = cells;
      imageCell.classList.add('solutions-card-image');
      contentCell.classList.add('solutions-card-content');
    } else if (cells.length === 1) {
      /* Single cell - check if it has an image */
      const cell = cells[0];
      const img = cell.querySelector('img');
      if (img) {
        cell.classList.add('solutions-card-image');
      } else {
        cell.classList.add('solutions-card-content');
      }
    }

    /* Process links to add arrow icon */
    const links = row.querySelectorAll('a');
    links.forEach((link) => {
      if (!link.querySelector('.arrow-icon')) {
        link.classList.add('solutions-card-link');
        const arrow = document.createElement('span');
        arrow.classList.add('arrow-icon');
        arrow.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
        link.innerHTML = '';
        link.appendChild(arrow);
      }
    });
  });
}

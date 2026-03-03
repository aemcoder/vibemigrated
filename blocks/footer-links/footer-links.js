export default function decorate(block) {
  // Find the rows in the block
  const rows = [...block.children];

  // Row 1: Copyright text
  // Row 2: Navigation links
  // Row 3: Trademark/supporting copy
  // Row 4: Logo image

  rows.forEach((row, index) => {
    const cells = [...row.children];
    // Unwrap single-cell rows
    if (cells.length === 1) {
      row.innerHTML = cells[0].innerHTML;
    }

    switch (index) {
      case 0:
        row.classList.add('footer-links-copyright');
        break;
      case 1:
        row.classList.add('footer-links-nav');
        break;
      case 2:
        row.classList.add('footer-links-trademark');
        break;
      case 3:
        row.classList.add('footer-links-logo');
        break;
      default:
        break;
    }
  });
}

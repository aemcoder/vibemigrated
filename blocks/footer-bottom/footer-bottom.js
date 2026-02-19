export default function decorate(block) {
  const rows = [...block.children];

  // First row: links row
  if (rows[0]) {
    rows[0].classList.add('footer-bottom-links');
  }

  // Second row: copyright row
  if (rows[1]) {
    rows[1].classList.add('footer-bottom-copyright');
  }
}

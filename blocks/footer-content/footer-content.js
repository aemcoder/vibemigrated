export default function decorate(block) {
  // Identify rows by their content purpose
  const rows = [...block.children];

  if (rows.length >= 1) {
    rows[0].classList.add('footer-content-copyright');
  }
  if (rows.length >= 2) {
    rows[1].classList.add('footer-content-links');
  }
  if (rows.length >= 3) {
    rows[2].classList.add('footer-content-trademark');
  }
  if (rows.length >= 4) {
    rows[3].classList.add('footer-content-logo');
  }
}

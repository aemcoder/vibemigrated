export default function decorate(block) {
  const rows = [...block.children];

  // First row = top region (4 columns: websites, resources, quick links, social)
  if (rows[0]) {
    rows[0].classList.add('footer-top-region');
    const topCols = [...rows[0].children];
    if (topCols[0]) topCols[0].classList.add('footer-websites');
    if (topCols[1]) topCols[1].classList.add('footer-resources');
    if (topCols[2]) topCols[2].classList.add('footer-quicklinks');
    if (topCols[3]) topCols[3].classList.add('footer-social');
  }

  // Second row = bottom region (3 columns: logo, utility links, copyright)
  if (rows[1]) {
    rows[1].classList.add('footer-bottom-region');
    const bottomCols = [...rows[1].children];
    if (bottomCols[0]) bottomCols[0].classList.add('footer-logo');
    if (bottomCols[1]) bottomCols[1].classList.add('footer-utility-links');
    if (bottomCols[2]) bottomCols[2].classList.add('footer-copyright');
  }
}

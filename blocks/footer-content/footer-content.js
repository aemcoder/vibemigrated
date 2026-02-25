export default function decorate(block) {
  // Get all direct row divs
  const rows = [...block.children];

  // First row is the top region (4 columns: info, resources, quick links, social)
  if (rows[0]) {
    rows[0].classList.add('footer-content-top');
    const topCols = [...rows[0].children];
    topCols.forEach((col, i) => {
      col.classList.add('footer-content-col');
      if (i === 0) col.classList.add('footer-content-info');
      if (i === 1) col.classList.add('footer-content-resources');
      if (i === 2) col.classList.add('footer-content-quicklinks');
      if (i === 3) col.classList.add('footer-content-social');
    });
  }

  // Second row is the bottom region (3 columns: logo, utility links, copyright)
  if (rows[1]) {
    rows[1].classList.add('footer-content-bottom');
    const bottomCols = [...rows[1].children];
    bottomCols.forEach((col, i) => {
      col.classList.add('footer-content-bottom-col');
      if (i === 0) col.classList.add('footer-content-logo');
      if (i === 1) col.classList.add('footer-content-utility');
      if (i === 2) col.classList.add('footer-content-copyright');
    });
  }

  // Make social links horizontal
  const socialCol = block.querySelector('.footer-content-social');
  if (socialCol) {
    const socialLinks = socialCol.querySelectorAll('li');
    socialLinks.forEach((li) => {
      const link = li.querySelector('a');
      if (link) {
        link.classList.add('footer-social-icon');
      }
    });
  }
}

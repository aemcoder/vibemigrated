export default function decorate(block) {
  // Get the two main columns: left (copyright + links) and right (social icons)
  const rows = block.querySelectorAll(':scope > div');
  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length === 2) {
      row.classList.add('footer-copyright-row');
      cols[0].classList.add('footer-copyright-left');
      cols[1].classList.add('footer-copyright-right');
    }
  });

  // Style social icon links
  const rightCol = block.querySelector('.footer-copyright-right');
  if (rightCol) {
    const socialLinks = rightCol.querySelectorAll('a');
    socialLinks.forEach((link) => {
      link.classList.add('footer-copyright-social-link');
    });
  }

  // Style paragraphs in left column
  const leftCol = block.querySelector('.footer-copyright-left');
  if (leftCol) {
    const paragraphs = leftCol.querySelectorAll(':scope > p');
    paragraphs.forEach((p, i) => {
      if (i === 0) p.classList.add('footer-copyright-logo');
      if (i === 1) p.classList.add('footer-copyright-text');
      if (i === 2) p.classList.add('footer-copyright-links');
    });
  }
}

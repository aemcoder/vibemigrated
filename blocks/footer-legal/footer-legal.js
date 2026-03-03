export default function decorate(block) {
  // Get the single row with two columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');
  if (columns.length >= 2) {
    columns[0].classList.add('footer-legal-info');
    columns[1].classList.add('footer-legal-socials');
  }

  // Style the info column: separate copyright area from links
  const infoCol = columns[0];
  if (infoCol) {
    // Find the list of legal links and add class
    const linksList = infoCol.querySelector('ul');
    if (linksList) {
      linksList.classList.add('footer-legal-links');
    }

    // Find the copyright area (image + text before the list)
    const copyrightElements = [];
    for (const child of infoCol.children) {
      if (child.tagName === 'UL') break;
      copyrightElements.push(child);
    }
    if (copyrightElements.length > 0) {
      const copyrightWrap = document.createElement('div');
      copyrightWrap.classList.add('footer-legal-copyright');
      copyrightElements.forEach((el) => copyrightWrap.appendChild(el));
      infoCol.prepend(copyrightWrap);
    }
  }

  // Style social icons column
  const socialsCol = columns[1];
  if (socialsCol) {
    const socialLinks = socialsCol.querySelectorAll('a');
    socialLinks.forEach((link) => {
      link.classList.add('footer-legal-social-icon');
    });
  }
}

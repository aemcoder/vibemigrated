export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  // First row: main content (4 columns: intro, resources, quick links, social)
  if (rows[0]) {
    rows[0].classList.add('footer-links-top');
    const topCols = [...rows[0].children];
    if (topCols[0]) topCols[0].classList.add('footer-links-intro');
    if (topCols[1]) topCols[1].classList.add('footer-links-resources');
    if (topCols[2]) topCols[2].classList.add('footer-links-quicklinks');
    if (topCols[3]) {
      topCols[3].classList.add('footer-links-social');
      // Style social links as icon circles
      const socialLinks = topCols[3].querySelectorAll('a');
      socialLinks.forEach((link) => {
        const text = link.textContent.trim().toLowerCase();
        link.setAttribute('aria-label', link.textContent.trim());
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        link.dataset.platform = text;
        link.textContent = '';
      });
    }
  }

  // Second row: bottom bar (logo, utility links, copyright)
  if (rows[1]) {
    rows[1].classList.add('footer-links-bottom');
    const bottomCols = [...rows[1].children];
    if (bottomCols[0]) bottomCols[0].classList.add('footer-links-logo');
    if (bottomCols[1]) {
      bottomCols[1].classList.add('footer-links-utility');
      // Split pipe-separated links into individual items
      const paragraph = bottomCols[1].querySelector('p');
      if (paragraph) {
        const links = [...paragraph.querySelectorAll('a')];
        const ul = document.createElement('ul');
        links.forEach((link) => {
          const li = document.createElement('li');
          li.appendChild(link.cloneNode(true));
          ul.appendChild(li);
        });
        paragraph.replaceWith(ul);
      }
    }
    if (bottomCols[2]) bottomCols[2].classList.add('footer-links-copyright');
  }
}

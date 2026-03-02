export default function decorate(block) {
  // Find all rows in the block
  const rows = [...block.children];

  rows.forEach((row) => {
    const cells = [...row.children];

    cells.forEach((cell) => {
      // If the cell contains a list of links, mark it as the links section
      const ul = cell.querySelector('ul');
      if (ul) {
        cell.classList.add('footer-links-nav');
        // Convert list items to inline links
        const links = [...ul.querySelectorAll('a')];
        const linkContainer = document.createElement('div');
        linkContainer.classList.add('footer-links-nav-links');
        links.forEach((link) => {
          linkContainer.appendChild(link.cloneNode(true));
        });
        cell.replaceChildren(linkContainer);
      }

      // If the cell contains an image (logo), mark it
      const img = cell.querySelector('img');
      if (img && !ul) {
        cell.classList.add('footer-links-logo');
      }

      // If the cell contains only text (copyright or trademark), detect which
      const text = cell.textContent.trim();
      if (!ul && !img) {
        if (text.startsWith('©') || text.includes('All rights reserved')) {
          cell.classList.add('footer-links-copyright');
        } else if (text.includes('trademark') || text.includes('GRACE')) {
          cell.classList.add('footer-links-trademark');
        }
      }
    });
  });
}

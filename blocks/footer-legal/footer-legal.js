/**
 * Footer Legal Block
 * Displays logo, utility links, and copyright in a horizontal bar
 * Migrated from AstraZeneca .footer__bottom-region
 */
export default function decorate(block) {
  // Get the rows from the block
  const rows = [...block.querySelectorAll(':scope > div')];

  // Create container structure
  const container = document.createElement('div');
  container.className = 'footer-legal-container';

  // Process each row
  rows.forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')];

    cells.forEach((cell) => {
      // Check for logo image
      const img = cell.querySelector('img');
      if (img) {
        const logoDiv = document.createElement('div');
        logoDiv.className = 'footer-legal-logo';
        logoDiv.appendChild(img.cloneNode(true));
        container.appendChild(logoDiv);
        return;
      }

      // Check for links list (utility links)
      const links = cell.querySelectorAll('a');
      if (links.length > 1) {
        const linksNav = document.createElement('nav');
        linksNav.className = 'footer-legal-links';
        linksNav.setAttribute('aria-label', 'Legal links');

        const ul = document.createElement('ul');
        links.forEach((link) => {
          const li = document.createElement('li');
          li.appendChild(link.cloneNode(true));
          ul.appendChild(li);
        });

        linksNav.appendChild(ul);
        container.appendChild(linksNav);
        return;
      }

      // Check for copyright text (contains ©)
      const text = cell.textContent.trim();
      if (text.includes('©') || text.toLowerCase().includes('copyright')) {
        const copyrightDiv = document.createElement('div');
        copyrightDiv.className = 'footer-legal-copyright';
        copyrightDiv.textContent = text;
        container.appendChild(copyrightDiv);
      }
    });
  });

  // Clear and rebuild block
  block.textContent = '';
  block.appendChild(container);
}


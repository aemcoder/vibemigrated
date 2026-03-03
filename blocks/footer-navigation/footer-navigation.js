export default function decorate(block) {
  // Structure: The block has rows from the document table
  // Row 1: Social icons row (social links with images)
  // Row 2: App badges row (app store links)
  // Row 3: Legal links row (list of legal links)
  // Row 4: Copyright row (logo + copyright text)

  const rows = [...block.children];

  // Clear existing content and rebuild
  block.innerHTML = '';

  // Create top section (social + apps)
  const topSection = document.createElement('div');
  topSection.className = 'footer-navigation-top';

  // Create bottom section (legal + copyright)
  const bottomSection = document.createElement('div');
  bottomSection.className = 'footer-navigation-bottom';

  rows.forEach((row, index) => {
    const columns = [...row.children];
    if (index === 0) {
      // Social icons row
      row.className = 'footer-navigation-social';
      // Make all images inline
      const images = row.querySelectorAll('picture');
      images.forEach((pic) => {
        const parent = pic.closest('p') || pic.parentElement;
        if (parent) parent.classList.add('social-icon');
      });
      topSection.appendChild(row);
    } else if (index === 1) {
      // App badges row
      row.className = 'footer-navigation-apps';
      const images = row.querySelectorAll('picture');
      images.forEach((pic) => {
        const parent = pic.closest('p') || pic.parentElement;
        if (parent) parent.classList.add('app-badge');
      });
      topSection.appendChild(row);
    } else if (index === 2) {
      // Legal links row
      row.className = 'footer-navigation-legal';
      const list = row.querySelector('ul');
      if (list) {
        list.className = 'legal-links-list';
      }
      bottomSection.appendChild(row);
    } else if (index === 3) {
      // Copyright row
      row.className = 'footer-navigation-copyright';
      bottomSection.appendChild(row);
    }
  });

  block.appendChild(topSection);

  // Add separator
  const separator = document.createElement('hr');
  separator.className = 'footer-navigation-separator';
  block.appendChild(separator);

  block.appendChild(bottomSection);
}

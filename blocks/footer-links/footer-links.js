export default function decorate(block) {
  // The block has 4 rows (one per column in the footer grid)
  const rows = [...block.children];

  // Create a grid container
  const grid = document.createElement('div');
  grid.className = 'footer-links-grid';

  rows.forEach((row, index) => {
    const col = document.createElement('div');
    col.className = 'footer-links-col';

    const content = row.querySelector(':scope > div');
    if (content) {
      // Move all children from the content div into the column
      while (content.firstChild) {
        col.appendChild(content.firstChild);
      }
    }

    if (index === 0) {
      col.classList.add('footer-links-brand');

      // Combine logo + brand name into a single row
      const logoLink = col.querySelector('a.footer-logo, a:first-child');
      const heading = col.querySelector('h3');
      if (logoLink && heading && !logoLink.closest('ul')) {
        logoLink.classList.add('footer-logo-link');
        heading.classList.add('footer-brand-name');
        const brandRow = document.createElement('div');
        brandRow.className = 'footer-brand-row';
        // Insert brandRow before logoLink
        logoLink.parentNode.insertBefore(brandRow, logoLink);
        brandRow.appendChild(logoLink);
        brandRow.appendChild(heading);
      } else {
        if (logoLink && !logoLink.closest('ul')) {
          logoLink.classList.add('footer-logo-link');
        }
        if (heading) {
          heading.classList.add('footer-brand-name');
        }
      }

      // Style the social links list
      const ul = col.querySelector('ul');
      if (ul) {
        ul.className = 'footer-social-icons';
        // Wrap each social icon image in a circular container
        ul.querySelectorAll('li a').forEach((a) => {
          a.classList.add('footer-icon-link');
          const img = a.querySelector('img');
          if (img) {
            const iconWrap = document.createElement('span');
            iconWrap.className = 'footer-icon-circle';
            img.parentNode.insertBefore(iconWrap, img);
            iconWrap.appendChild(img);
          }
        });
      }
    } else {
      col.classList.add('footer-links-nav');
    }

    grid.appendChild(col);
  });

  // Replace block content with the grid
  block.textContent = '';
  block.appendChild(grid);
}

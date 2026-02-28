export default function decorate(block) {
  // Get the single row with 4 columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('footer-links-grid');

  const columns = [...row.children];
  columns.forEach((col, index) => {
    if (index === 0) {
      // First column: logo/brand + social icons
      col.classList.add('footer-links-brand');

      // Style the brand name
      const brandP = col.querySelector('p strong');
      if (brandP) {
        brandP.closest('p').classList.add('footer-links-logo');
      }

      // Style the social icons row
      const iconP = col.querySelector('p:has(.icon)');
      if (iconP) {
        iconP.classList.add('footer-links-social');
        // Wrap each icon in a circular background
        iconP.querySelectorAll('.icon').forEach((icon) => {
          const wrapper = document.createElement('a');
          wrapper.href = '#';
          wrapper.className = 'footer-links-social-icon';
          wrapper.setAttribute('aria-label', icon.className.replace('icon icon-', ''));
          icon.parentNode.insertBefore(wrapper, icon);
          wrapper.appendChild(icon);
        });
      }
    } else {
      // Link columns: heading + list of links
      col.classList.add('footer-links-nav');
    }
  });
}

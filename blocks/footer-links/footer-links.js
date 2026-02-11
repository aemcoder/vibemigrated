export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  // Create container for the footer links layout
  const container = document.createElement('div');
  container.className = 'footer-links-container';

  rows.forEach((row) => {
    const cols = [...row.children];
    row.className = 'footer-links-row';

    cols.forEach((col, index) => {
      col.className = 'footer-links-column';

      // Check if this column contains social media links
      const links = col.querySelectorAll('a');
      const hasSocialIcons = [...links].some((link) => {
        const href = link.href.toLowerCase();
        return href.includes('linkedin.com')
          || href.includes('instagram.com')
          || href.includes('facebook.com')
          || href.includes('twitter.com')
          || href.includes('youtube.com')
          || href.includes('glassdoor.');
      });

      if (hasSocialIcons) {
        col.classList.add('footer-links-social');
        const ul = col.querySelector('ul');
        if (ul) {
          ul.className = 'social-links';
          ul.querySelectorAll('li').forEach((li) => {
            const link = li.querySelector('a');
            if (link) {
              const href = link.href.toLowerCase();
              if (href.includes('linkedin.com')) link.classList.add('social-linkedin');
              else if (href.includes('instagram.com')) link.classList.add('social-instagram');
              else if (href.includes('facebook.com')) link.classList.add('social-facebook');
              else if (href.includes('twitter.com')) link.classList.add('social-twitter');
              else if (href.includes('youtube.com')) link.classList.add('social-youtube');
              else if (href.includes('glassdoor.')) link.classList.add('social-glassdoor');
            }
          });
        }
      }

      // Style link lists
      const ul = col.querySelector('ul');
      if (ul && !ul.classList.contains('social-links')) {
        ul.className = 'footer-link-list';
      }

      // Add column type class based on position
      if (index === 0) col.classList.add('footer-links-info');
      else if (hasSocialIcons) col.classList.add('footer-links-social');
      else col.classList.add('footer-links-nav');
    });

    container.appendChild(row);
  });

  block.textContent = '';
  block.appendChild(container);
}

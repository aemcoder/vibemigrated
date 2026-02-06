export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`footer-columns-${cols.length}-cols`);

  // Process each column
  [...block.children].forEach((row) => {
    [...row.children].forEach((col, index) => {
      // Add column type class based on position
      if (index === 0) {
        col.classList.add('footer-columns-info');
      } else if (index === cols.length - 1) {
        col.classList.add('footer-columns-social');
        // Process social links
        const links = col.querySelectorAll('a');
        links.forEach((link) => {
          const href = link.getAttribute('href') || '';
          if (href.includes('linkedin')) link.classList.add('social-linkedin');
          else if (href.includes('instagram')) link.classList.add('social-instagram');
          else if (href.includes('facebook')) link.classList.add('social-facebook');
          else if (href.includes('twitter') || href.includes('x.com')) link.classList.add('social-twitter');
          else if (href.includes('youtube')) link.classList.add('social-youtube');
          else if (href.includes('glassdoor')) link.classList.add('social-glassdoor');
        });
      } else {
        col.classList.add('footer-columns-links');
      }

      // Find and enhance headings
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('footer-columns-title');
      }

      // Find and enhance link lists
      const ul = col.querySelector('ul');
      if (ul) {
        ul.classList.add('footer-columns-link-list');
      }
    });
  });
}

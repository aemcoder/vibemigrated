export default function decorate(block) {
  // Get all direct child divs (columns)
  const columns = [...block.children];

  columns.forEach((column, index) => {
    // Add column class
    column.classList.add('footer-top-column');
    column.classList.add(`footer-top-column-${index + 1}`);

    // Find and style headings
    const heading = column.querySelector('h3, h2, h1');
    if (heading) {
      heading.classList.add('footer-top-title');
    }

    // Find and style link lists
    const lists = column.querySelectorAll('ul');
    lists.forEach((list) => {
      list.classList.add('footer-top-links');
    });

    // Handle social media column (column 4)
    if (index === 3) {
      column.classList.add('footer-top-social');
      const socialLinks = column.querySelectorAll('li');
      socialLinks.forEach((item) => {
        item.classList.add('footer-top-social-item');
        const link = item.querySelector('a');
        if (link) {
          link.classList.add('footer-top-social-link');
          // Add social platform class based on href
          const href = link.getAttribute('href') || '';
          if (href.includes('linkedin')) link.classList.add('social-linkedin');
          else if (href.includes('instagram')) link.classList.add('social-instagram');
          else if (href.includes('facebook')) link.classList.add('social-facebook');
          else if (href.includes('twitter') || href.includes('x.com')) link.classList.add('social-twitter');
          else if (href.includes('youtube')) link.classList.add('social-youtube');
          else if (href.includes('glassdoor')) link.classList.add('social-glassdoor');
        }
      });
    }

    // Handle info column (column 1)
    if (index === 0) {
      column.classList.add('footer-top-info');
      const colophon = column.querySelector('div:not(:first-child)');
      if (colophon) {
        colophon.classList.add('footer-top-colophon');
      }
    }
  });
}

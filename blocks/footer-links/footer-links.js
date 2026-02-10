export default function decorate(block) {
  // Get all rows (columns) in the block
  const columns = [...block.children];

  // Add column classes for styling
  columns.forEach((column, index) => {
    column.classList.add('footer-links-column');
    column.classList.add(`footer-links-column-${index + 1}`);

    // Find and process links list
    const lists = column.querySelectorAll('ul');
    lists.forEach((list) => {
      list.classList.add('footer-links-list');
    });

    // Find headings
    const headings = column.querySelectorAll('h2, h3');
    headings.forEach((heading) => {
      heading.classList.add('footer-links-title');
    });

    // Process social links column (last column)
    if (index === columns.length - 1) {
      column.classList.add('footer-links-social');
      const links = column.querySelectorAll('a');
      links.forEach((link) => {
        const text = link.textContent.trim().toLowerCase();
        if (text.includes('linkedin')) link.classList.add('social-linkedin');
        else if (text.includes('instagram')) link.classList.add('social-instagram');
        else if (text.includes('facebook')) link.classList.add('social-facebook');
        else if (text.includes('twitter') || text.includes('x')) link.classList.add('social-twitter');
        else if (text.includes('youtube')) link.classList.add('social-youtube');
        else if (text.includes('glassdoor')) link.classList.add('social-glassdoor');
      });
    }
  });
}


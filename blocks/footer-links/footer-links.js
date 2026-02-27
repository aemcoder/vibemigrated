export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  rows.forEach((row) => {
    // Each row has columns (direct children divs)
    const columns = [...row.children];
    row.classList.add('footer-links-row');

    columns.forEach((col) => {
      col.classList.add('footer-links-col');

      // Check if this column has a UL with social-style links (short text like "LinkedIn", "Instagram")
      const ul = col.querySelector('ul');
      if (ul) {
        const items = [...ul.querySelectorAll('li')];
        const socialPlatforms = ['linkedin', 'instagram', 'facebook', 'twitter', 'youtube', 'glassdoor'];
        const isSocial = items.some((li) => {
          const text = li.textContent.trim().toLowerCase();
          return socialPlatforms.some((platform) => text.includes(platform));
        });

        if (isSocial) {
          col.classList.add('footer-links-social');
          ul.classList.add('footer-links-social-list');
          items.forEach((li) => {
            const link = li.querySelector('a');
            if (link) {
              const text = link.textContent.trim().toLowerCase();
              const platform = socialPlatforms.find((p) => text.includes(p)) || 'social';
              link.classList.add('footer-links-social-icon');
              link.dataset.platform = platform;
              link.setAttribute('aria-label', link.textContent.trim());
            }
          });
        } else {
          ul.classList.add('footer-links-list');
        }
      }

      // Add class to first column if it has description paragraphs (the info column)
      const heading = col.querySelector('h3');
      const paragraphs = col.querySelectorAll('p');
      if (heading && paragraphs.length > 0) {
        col.classList.add('footer-links-info');
      }
    });
  });
}

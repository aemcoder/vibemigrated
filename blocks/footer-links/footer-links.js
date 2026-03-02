export default function decorate(block) {
  // Find the single row and treat each cell as a column
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  row.classList.add('footer-links-row');

  columns.forEach((col, index) => {
    col.classList.add('footer-links-col');
    if (index === 0) col.classList.add('footer-links-col-info');
    if (index === 1) col.classList.add('footer-links-col-resources');
    if (index === 2) col.classList.add('footer-links-col-quicklinks');
    if (index === 3) col.classList.add('footer-links-col-social');
  });

  // Style social media links as icon circles
  const socialCol = block.querySelector('.footer-links-col-social');
  if (socialCol) {
    const socialList = socialCol.querySelector('ul');
    if (socialList) {
      socialList.classList.add('footer-links-social-list');
      const items = socialList.querySelectorAll('li');
      items.forEach((item) => {
        const link = item.querySelector('a');
        if (link) {
          const href = link.getAttribute('href') || '';
          let platform = '';
          if (href.includes('linkedin')) platform = 'linkedin';
          else if (href.includes('instagram')) platform = 'instagram';
          else if (href.includes('facebook')) platform = 'facebook';
          else if (href.includes('twitter') || href.includes('x.com')) platform = 'twitter';
          else if (href.includes('youtube')) platform = 'youtube';
          else if (href.includes('glassdoor')) platform = 'glassdoor';
          if (platform) {
            link.classList.add('footer-links-social-icon', `footer-links-social-icon-${platform}`);
            link.setAttribute('aria-label', link.textContent.trim());
          }
        }
      });
    }
  }

  // Find the spacer hr in the info column and wrap content around it
  const infoCol = block.querySelector('.footer-links-col-info');
  if (infoCol) {
    const hr = infoCol.querySelector('hr');
    if (hr) {
      hr.classList.add('footer-links-spacer');
    }
  }
}

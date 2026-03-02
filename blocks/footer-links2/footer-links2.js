export default function decorate(block) {
  // The block has a single row with 4 columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];

  // Tag each column with a role class
  if (columns[0]) columns[0].classList.add('footer-links2-sites');
  if (columns[1]) columns[1].classList.add('footer-links2-resources');
  if (columns[2]) columns[2].classList.add('footer-links2-quicklinks');
  if (columns[3]) columns[3].classList.add('footer-links2-social');

  // Process social media column — add icon classes to links
  const socialCol = columns[3];
  if (socialCol) {
    const links = socialCol.querySelectorAll('a');
    links.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const text = link.textContent.trim().toLowerCase();
      let platform = '';

      if (href.includes('linkedin') || text.includes('linkedin')) platform = 'linkedin';
      else if (href.includes('instagram') || text.includes('instagram')) platform = 'instagram';
      else if (href.includes('facebook') || text.includes('facebook')) platform = 'facebook';
      else if (href.includes('twitter') || text.includes('twitter') || href.includes('x.com')) platform = 'twitter';
      else if (href.includes('youtube') || text.includes('youtube')) platform = 'youtube';
      else if (href.includes('glassdoor') || text.includes('glassdoor')) platform = 'glassdoor';

      if (platform) {
        link.classList.add('social-icon', `social-icon-${platform}`);
        link.setAttribute('aria-label', text || platform);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  // Ensure all external links open in new tab
  block.querySelectorAll('a[href^="http"]').forEach((link) => {
    if (!link.getAttribute('target')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

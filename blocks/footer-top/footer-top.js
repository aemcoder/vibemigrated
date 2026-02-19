export default function decorate(block) {
  // Get the single row and treat its children as columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('footer-top-columns');
  const cols = [...row.querySelectorAll(':scope > div')];
  cols.forEach((col, i) => {
    col.classList.add('footer-top-col', `footer-top-col-${i + 1}`);
  });

  // Find the social media column (last column)
  const socialCol = block.querySelector('.footer-top-col-4');
  if (socialCol) {
    const ul = socialCol.querySelector('ul');
    if (ul) {
      ul.classList.add('footer-top-social');
      const items = [...ul.querySelectorAll('li a')];
      items.forEach((link) => {
        const text = link.textContent.trim().toLowerCase();
        let platform = '';
        if (text.includes('linkedin')) platform = 'linkedin';
        else if (text.includes('instagram')) platform = 'instagram';
        else if (text.includes('facebook')) platform = 'facebook';
        else if (text.includes('twitter')) platform = 'twitter';
        else if (text.includes('youtube')) platform = 'youtube';
        else if (text.includes('glassdoor')) platform = 'glassdoor';

        if (platform) {
          link.classList.add(`footer-top-social-${platform}`);
          link.setAttribute('aria-label', link.textContent.trim());
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener noreferrer');
          link.dataset.social = platform;
          link.textContent = '';
        }
      });
    }
  }
}

export default function decorate(block) {
  // Find the single row and its columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');

  // Add column-specific classes
  columns.forEach((col, index) => {
    switch (index) {
      case 0:
        col.classList.add('footer-links-info');
        break;
      case 1:
        col.classList.add('footer-links-resources');
        break;
      case 2:
        col.classList.add('footer-links-quick');
        break;
      case 3:
        col.classList.add('footer-links-social');
        // Transform social media links into icon circles
        decorateSocialLinks(col);
        break;
      default:
        break;
    }
  });
}

function decorateSocialLinks(col) {
  const links = col.querySelectorAll('a');
  links.forEach((link) => {
    const text = link.textContent.trim().toLowerCase();
    let platform = '';
    if (text.includes('linkedin')) platform = 'linkedin';
    else if (text.includes('instagram')) platform = 'instagram';
    else if (text.includes('facebook')) platform = 'facebook';
    else if (text.includes('twitter') || text.includes('x')) platform = 'twitter';
    else if (text.includes('youtube')) platform = 'youtube';
    else if (text.includes('glassdoor')) platform = 'glassdoor';

    if (platform) {
      link.classList.add('social-icon', `social-icon-${platform}`);
      link.setAttribute('aria-label', link.textContent.trim());
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

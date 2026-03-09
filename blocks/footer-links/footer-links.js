export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
  }

  const columns = row ? row.querySelectorAll(':scope > div') : [];
  columns.forEach((col, index) => {
    col.classList.add('footer-links-col');
    if (index === 0) col.classList.add('footer-links-col--info');
    if (index === 1) col.classList.add('footer-links-col--resources');
    if (index === 2) col.classList.add('footer-links-col--quick');
    if (index === 3) col.classList.add('footer-links-col--social');
  });

  // Style social media links as icon buttons
  const socialCol = block.querySelector('.footer-links-col--social');
  if (socialCol) {
    const links = socialCol.querySelectorAll('a');
    links.forEach((link) => {
      const text = link.textContent.trim().toLowerCase();
      link.classList.add('social-icon');
      if (text.includes('linkedin')) link.classList.add('social-icon--linkedin');
      else if (text.includes('instagram')) link.classList.add('social-icon--instagram');
      else if (text.includes('facebook')) link.classList.add('social-icon--facebook');
      else if (text.includes('twitter')) link.classList.add('social-icon--twitter');
      else if (text.includes('youtube')) link.classList.add('social-icon--youtube');
      else if (text.includes('glassdoor')) link.classList.add('social-icon--glassdoor');
    });
  }

  // Style the heading links
  const headingLink = block.querySelector('.footer-links-col--info h3 a');
  if (headingLink) {
    headingLink.classList.add('footer-links-heading-link');
  }
}

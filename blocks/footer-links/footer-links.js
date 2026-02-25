export default function decorate(block) {
  // Get the single row with all columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];

  // Tag each column with a role class
  columns.forEach((col, i) => {
    if (i === 0) col.classList.add('footer-links-info');
    if (i === 1) col.classList.add('footer-links-resources');
    if (i === 2) col.classList.add('footer-links-quick');
    if (i === 3) col.classList.add('footer-links-social');
  });

  // For social media column, convert text links into icon-style circular links
  const socialCol = row.querySelector('.footer-links-social');
  if (socialCol) {
    const links = socialCol.querySelectorAll('ul a');
    links.forEach((a) => {
      const text = a.textContent.trim().toLowerCase();
      a.setAttribute('aria-label', a.textContent.trim());
      a.classList.add('social-icon');
      // Map to platform slugs for CSS
      if (text.includes('linkedin')) a.classList.add('social-linkedin');
      else if (text.includes('instagram')) a.classList.add('social-instagram');
      else if (text.includes('facebook')) a.classList.add('social-facebook');
      else if (text.includes('twitter')) a.classList.add('social-twitter');
      else if (text.includes('youtube')) a.classList.add('social-youtube');
      else if (text.includes('glassdoor')) a.classList.add('social-glassdoor');
    });
  }
}

export default function decorate(block) {
  // The block has one row with 4 columns
  const row = block.children[0];
  if (!row) return;

  const columns = [...row.children];

  // Add semantic classes to each column
  if (columns[0]) columns[0].classList.add('footer-top-info');
  if (columns[1]) columns[1].classList.add('footer-top-resources');
  if (columns[2]) columns[2].classList.add('footer-top-quicklinks');
  if (columns[3]) columns[3].classList.add('footer-top-social');

  // Style social media links as icon circles
  const socialCol = columns[3];
  if (socialCol) {
    const socialLinks = socialCol.querySelectorAll('ul a');
    socialLinks.forEach((a) => {
      const text = a.textContent.trim().toLowerCase();
      a.classList.add('social-icon');
      if (text.includes('linkedin')) a.classList.add('social-linkedin');
      else if (text.includes('instagram')) a.classList.add('social-instagram');
      else if (text.includes('facebook')) a.classList.add('social-facebook');
      else if (text.includes('twitter')) a.classList.add('social-twitter');
      else if (text.includes('youtube')) a.classList.add('social-youtube');
      else if (text.includes('glassdoor')) a.classList.add('social-glassdoor');
      // Use first letter as icon fallback
      const abbr = text.charAt(0).toUpperCase();
      a.setAttribute('aria-label', a.textContent.trim());
      a.dataset.abbr = abbr;
    });
  }
}

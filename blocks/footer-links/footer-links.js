export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = [...row.children];
    cols.forEach((col, index) => {
      col.classList.add('footer-links-col');
      // Add specific column class for targeted styling
      if (index === 0) col.classList.add('footer-links-info');
      if (index === 1) col.classList.add('footer-links-resources');
      if (index === 2) col.classList.add('footer-links-quick');
      if (index === 3) col.classList.add('footer-links-social');
    });
  });

  // Add social media icon classes
  const socialCol = block.querySelector('.footer-links-social');
  if (socialCol) {
    const links = socialCol.querySelectorAll('ul a');
    const platforms = ['linkedin', 'instagram', 'facebook', 'twitter', 'youtube', 'glassdoor'];
    links.forEach((link, i) => {
      if (platforms[i]) {
        link.classList.add(`social-${platforms[i]}`);
      }
    });
  }
}

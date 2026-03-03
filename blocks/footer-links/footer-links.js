export default function decorate(block) {
  // The block has a single row with 4 columns (logo/social + 3 nav columns)
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');
  if (columns.length < 1) return;

  // First column: logo + social icons
  const logoCol = columns[0];
  logoCol.classList.add('footer-links-logo');

  // Extract the logo heading (first h2) and wrap it
  const logoHeading = logoCol.querySelector('h2');
  if (logoHeading) {
    logoHeading.classList.add('footer-links-brand');
  }

  // Find the social icons list
  const socialList = logoCol.querySelector('ul');
  if (socialList) {
    socialList.classList.add('footer-links-social');
  }

  // Navigation columns (remaining columns)
  for (let i = 1; i < columns.length; i++) {
    columns[i].classList.add('footer-links-nav');
    const heading = columns[i].querySelector('h2');
    if (heading) {
      heading.classList.add('footer-links-nav-heading');
    }
    const navList = columns[i].querySelector('ul');
    if (navList) {
      navList.classList.add('footer-links-nav-list');
    }
  }
}

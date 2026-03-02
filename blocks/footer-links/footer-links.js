export default function decorate(block) {
  // Get all direct children (rows) and convert to columns layout
  const rows = [...block.children];
  if (rows.length === 1) {
    // Single row with multiple columns
    const row = rows[0];
    const cols = [...row.children];
    row.classList.add('footer-links-row');
    cols.forEach((col, i) => {
      col.classList.add('footer-links-col');
      if (i === 0) col.classList.add('footer-links-col-websites');
      if (i === 1) col.classList.add('footer-links-col-resources');
      if (i === 2) col.classList.add('footer-links-col-quicklinks');
      if (i === 3) col.classList.add('footer-links-col-social');
    });
  }

  // Style social media links as icon-style items
  const socialCol = block.querySelector('.footer-links-col-social');
  if (socialCol) {
    const socialList = socialCol.querySelector('ul');
    if (socialList) {
      socialList.classList.add('footer-links-social-list');
    }
  }

  // Add separator line in the websites column
  const websitesCol = block.querySelector('.footer-links-col-websites');
  if (websitesCol) {
    const hr = websitesCol.querySelector('hr');
    if (hr) {
      hr.classList.add('footer-links-separator');
    }
  }
}

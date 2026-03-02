export default function decorate(block) {
  // The block has a single row with 4 columns:
  // Column 1: AstraZeneca Websites (heading + description + metadata)
  // Column 2: Resources (heading + link list)
  // Column 3: Quick links (heading + link list)
  // Column 4: Social Media (heading + social link list)
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('footer-links-row');
  }

  const columns = block.querySelectorAll(':scope > div > div');
  columns.forEach((col, index) => {
    col.classList.add('footer-links-col');
    if (index === 0) col.classList.add('footer-links-col--sites');
    if (index === 1) col.classList.add('footer-links-col--resources');
    if (index === 2) col.classList.add('footer-links-col--quick');
    if (index === 3) col.classList.add('footer-links-col--social');
  });

  // Mark the social media column's links for icon-style rendering
  const socialCol = block.querySelector('.footer-links-col--social');
  if (socialCol) {
    const links = socialCol.querySelectorAll('ul li a');
    links.forEach((link) => {
      const text = link.textContent.trim().toLowerCase();
      link.classList.add('social-link');
      link.setAttribute('data-platform', text);
      link.setAttribute('aria-label', link.textContent.trim());
    });
  }
}

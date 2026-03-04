export default function decorate(block) {
  // Get the single row containing all columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.querySelectorAll(':scope > div')];

  // Add column classes
  columns.forEach((col, index) => {
    col.classList.add('footer-top-column');
    if (index === 0) col.classList.add('footer-top-column--info');
    if (index === 1) col.classList.add('footer-top-column--resources');
    if (index === 2) col.classList.add('footer-top-column--quicklinks');
    if (index === 3) col.classList.add('footer-top-column--social');
  });

  // In the social column, convert list items to icon-style links
  const socialCol = block.querySelector('.footer-top-column--social');
  if (socialCol) {
    const links = socialCol.querySelectorAll('ul a');
    links.forEach((link) => {
      const text = link.textContent.trim().toLowerCase();
      link.classList.add('footer-top-social-link');
      link.setAttribute('aria-label', link.textContent.trim());
      link.dataset.platform = text.replace(/\s+/g, '-');
    });
    const ul = socialCol.querySelector('ul');
    if (ul) ul.classList.add('footer-top-social-list');
  }
}

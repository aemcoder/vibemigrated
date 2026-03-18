export default function decorate(block) {
  // Get the single row with all columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];

  // Add semantic classes to each column
  columns.forEach((col, index) => {
    switch (index) {
      case 0:
        col.classList.add('footer-information-sites');
        break;
      case 1:
        col.classList.add('footer-information-resources');
        break;
      case 2:
        col.classList.add('footer-information-quicklinks');
        break;
      case 3:
        col.classList.add('footer-information-social');
        // Convert social links to icon-style links
        const links = col.querySelectorAll('ul a');
        links.forEach((link) => {
          const text = link.textContent.trim().toLowerCase();
          link.classList.add('social-icon');
          link.setAttribute('aria-label', link.textContent.trim());
          link.dataset.social = text;
        });
        break;
      default:
        break;
    }
  });
}

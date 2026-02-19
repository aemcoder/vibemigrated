export default function decorate(block) {
  // Get the single row and treat its children as columns
  const row = block.querySelector(':scope > div');
  if (!row) return;

  row.classList.add('footer-top-columns');
  const cols = [...row.querySelectorAll(':scope > div')];
  cols.forEach((col, i) => {
    col.classList.add('footer-top-col', `footer-top-col-${i + 1}`);
  });

  // Mark social list items with the platform class for icon styling
  const socialLinks = block.querySelectorAll('.footer-top-social a[data-social]');
  socialLinks.forEach((link) => {
    const platform = link.getAttribute('data-social');
    link.classList.add(`footer-top-social-${platform}`);
    // Wrap visible text in a screen-reader-only span
    const text = link.textContent;
    link.setAttribute('aria-label', text);
    link.textContent = '';
  });
}

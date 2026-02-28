export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('footer-links-row');
    const cols = [...row.children];
    cols.forEach((col, index) => {
      col.classList.add('footer-links-col');
      col.setAttribute('data-col', index + 1);

      // Style the social media column differently
      if (index === 3) {
        col.classList.add('footer-links-social');
        const links = col.querySelectorAll('ul li a');
        links.forEach((link) => {
          const text = link.textContent.trim().toLowerCase();
          link.classList.add('social-icon');
          link.setAttribute('data-platform', text);
          link.setAttribute('aria-label', link.textContent.trim());
        });
      }

      // Style the first column (AZ Websites info)
      if (index === 0) {
        col.classList.add('footer-links-info');
        // Add separator class to the first paragraph
        const paragraphs = col.querySelectorAll('p');
        if (paragraphs.length > 1) {
          paragraphs[paragraphs.length - 1].classList.add('footer-links-meta');
        }
      }
    });
  });
}

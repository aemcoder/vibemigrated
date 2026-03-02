export default function decorate(block) {
  // Determine column count and add class
  const row = block.querySelector(':scope > div');
  if (row) {
    const cols = row.children.length;
    block.classList.add(`columns-${cols}`);
  }

  const columns = block.querySelectorAll(':scope > div > div');

  // First column: info column
  if (columns.length > 0) {
    columns[0].classList.add('info-column');
  }

  // Last column: social media
  if (columns.length > 0) {
    const lastCol = columns[columns.length - 1];
    const links = lastCol.querySelectorAll('ul li a');
    if (links.length > 0) {
      lastCol.classList.add('social-column');
      links.forEach((link) => {
        const text = link.textContent.trim().toLowerCase();
        link.classList.add('social-icon');
        link.setAttribute('data-platform', text);
        const abbrevMap = {
          linkedin: 'in',
          instagram: '',
          facebook: 'f',
          twitter: '𝕏',
          youtube: '▶',
          glassdoor: '',
        };
        const abbrev = abbrevMap[text];
        link.setAttribute('aria-label', link.textContent.trim());
        if (abbrev !== undefined) link.textContent = abbrev;
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      });
    }
  }
}

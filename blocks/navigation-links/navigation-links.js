export default function decorate(block) {
  // Get the single row
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  cols.forEach((col, i) => {
    if (i === 0) {
      col.classList.add('navigation-links-image');
    } else {
      col.classList.add('navigation-links-content');

      // Find the breadcrumb paragraph (first p with links)
      const paragraphs = col.querySelectorAll('p');
      paragraphs.forEach((p) => {
        const links = p.querySelectorAll('a');
        if (links.length >= 2 && !p.classList.contains('breadcrumb')) {
          p.classList.add('breadcrumb');
          // Add chevron separators between links
          const allLinks = [...links];
          for (let j = 0; j < allLinks.length - 1; j++) {
            const chevron = document.createElement('span');
            chevron.classList.add('breadcrumb-separator');
            chevron.setAttribute('aria-hidden', 'true');
            allLinks[j].after(chevron);
          }
        }
      });

      // Find author and metadata paragraphs
      const allP = [...col.querySelectorAll('p')];
      allP.forEach((p) => {
        if (p.classList.contains('breadcrumb')) return;
        const text = p.textContent.trim();
        if (text.startsWith('By ')) {
          p.classList.add('author');
        } else if (/\d{4}/.test(text) && /min read/.test(text)) {
          p.classList.add('meta');
        }
      });
    }
  });
}

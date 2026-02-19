export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cols = [...row.children];
    row.classList.add('footer-end-row');

    cols.forEach((col, index) => {
      col.classList.add('footer-end-col');

      // Detect if this is the social icons column (contains only small images/links)
      const links = col.querySelectorAll('a');
      const imgs = col.querySelectorAll('img');

      if (imgs.length > 0 && links.length > 0) {
        // Check if all content is social icon links
        const paragraphs = col.querySelectorAll('p');
        const isSocialColumn = [...paragraphs].every((p) => {
          const link = p.querySelector('a');
          const img = p.querySelector('img');
          return link && img;
        });

        if (isSocialColumn && imgs.length >= 3) {
          col.classList.add('footer-end-socials');
        }
      }

      // Detect copyright column
      const text = col.textContent;
      if (text.includes('©') || text.includes('All rights reserved')) {
        col.classList.add('footer-end-copyright');
      }

      // Detect legal links column
      if (links.length >= 2 && !col.classList.contains('footer-end-socials') && !col.classList.contains('footer-end-copyright')) {
        col.classList.add('footer-end-legal');
      }
    });
  });
}

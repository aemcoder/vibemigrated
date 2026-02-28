export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('content-grid-row');
    const cols = [...row.children];
    cols.forEach((col, index) => {
      if (index === 0) {
        col.classList.add('content-grid-text');
      } else {
        col.classList.add('content-grid-image');
      }
      // Wrap standalone links in button container
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        if (link.closest('p')) {
          link.closest('p').classList.add('button-container');
        }
        link.classList.add('cta-button');
      });
    });
  });
}

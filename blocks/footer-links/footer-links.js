export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = [...row.children];
  columns.forEach((col, index) => {
    if (index === 0) {
      col.classList.add('footer-links-logo');
    } else {
      col.classList.add('footer-links-group');
    }

    // Style category headings
    const strongEls = col.querySelectorAll('p > strong');
    strongEls.forEach((strong) => {
      const p = strong.parentElement;
      p.classList.add('footer-links-heading');
    });
  });
}

export default function decorate(block) {
  /* process each card row */
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('competitive-advantage-card');
    const columns = [...row.children];
    if (columns.length >= 2) {
      columns[0].classList.add('competitive-advantage-image');
      columns[1].classList.add('competitive-advantage-content');

      /* wrap the last paragraph link as a CTA */
      const lastP = columns[1].querySelector('p:last-child');
      if (lastP && lastP.querySelector('a')) {
        lastP.classList.add('competitive-advantage-cta');
      }
    }
  });
}

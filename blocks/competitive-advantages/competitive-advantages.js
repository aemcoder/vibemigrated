export default function decorate(block) {
  /* process each card row */
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('card');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('card-image');
      cols[1].classList.add('card-body');
    }

    /* ensure CTA links are not decorated as buttons */
    row.querySelectorAll('p a').forEach((link) => {
      const p = link.closest('p');
      if (p) {
        p.classList.add('cta-link');
      }
    });
  });
}

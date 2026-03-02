export default function decorate(block) {
  /* process each card row */
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('medicare-cards-card');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('medicare-cards-image');
      cols[1].classList.add('medicare-cards-body');
    }

    /* Add chevron arrow to heading links */
    const link = row.querySelector('h3 a');
    if (link) {
      const chevron = document.createElement('span');
      chevron.classList.add('medicare-cards-chevron');
      chevron.setAttribute('aria-hidden', 'true');
      link.append(chevron);
    }
  });
}

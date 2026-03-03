export default function decorate(block) {
  /* process each row: [image | text] */
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('competitive-advantage-card');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('competitive-advantage-image');
      cols[1].classList.add('competitive-advantage-body');
    }
  });
}

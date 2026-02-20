export default function decorate(block) {
  // Add card class to each row
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('card');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('card-body');
      cols[1].classList.add('card-image');
    }
  });
}

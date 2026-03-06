export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('profile-card-row');
    const cols = [...row.children];
    if (cols.length >= 2) {
      cols[0].classList.add('profile-card-image');
      cols[1].classList.add('profile-card-content');
    }
  });
}

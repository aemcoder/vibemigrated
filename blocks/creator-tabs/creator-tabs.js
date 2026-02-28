export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    row.classList.add('creator-card');
    const cols = [...row.children];
    if (cols[0]) {
      cols[0].classList.add('creator-avatar');
    }
    if (cols[1]) {
      cols[1].classList.add('creator-info');
    }
  });
}

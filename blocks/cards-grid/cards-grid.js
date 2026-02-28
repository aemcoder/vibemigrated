export default function decorate(block) {
  const rows = [...block.children];
  const ul = document.createElement('ul');

  rows.forEach((row, index) => {
    const li = document.createElement('li');
    li.classList.add('cards-grid-card', `cards-grid-card-${index}`);

    const cols = [...row.children];
    cols.forEach((col) => {
      if (col.querySelector('picture') || col.querySelector('img')) {
        col.classList.add('cards-grid-card-image');
      } else if (col.textContent.trim()) {
        col.classList.add('cards-grid-card-body');
      } else {
        col.classList.add('cards-grid-card-empty');
      }
      li.append(col);
    });

    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}

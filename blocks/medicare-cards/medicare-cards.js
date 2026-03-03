export default function decorate(block) {
  /* build card list from block rows */
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    const cols = [...row.children];

    if (cols[0]) {
      cols[0].classList.add('medicare-cards-card-image');
      li.append(cols[0]);
    }

    if (cols[1]) {
      cols[1].classList.add('medicare-cards-card-body');
      li.append(cols[1]);
    }

    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}

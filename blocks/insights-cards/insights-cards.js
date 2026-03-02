export default function decorate(block) {
  const ul = document.createElement('ul');
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);

    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'insights-cards-card-image';
      } else {
        div.className = 'insights-cards-card-body';
      }
    });

    if (index === 0) {
      li.className = 'insights-cards-featured';
    } else {
      li.className = 'insights-cards-side';
    }

    ul.append(li);
  });

  block.replaceChildren(ul);
}

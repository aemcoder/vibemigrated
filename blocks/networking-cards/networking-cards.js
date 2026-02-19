export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row, index) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'networking-cards-card-image';
      } else {
        div.className = 'networking-cards-card-body';
      }
    });
    if (index === 0) li.classList.add('networking-cards-intro');
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}

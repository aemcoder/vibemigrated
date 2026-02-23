export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    const classes = ['card-image', 'card-body'];
    [...row.children].forEach((col, i) => {
      col.classList.add(classes[i] || 'card-body');
    });
    li.append(...row.children);
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}

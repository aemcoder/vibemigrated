export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) {
      const div = row.firstElementChild;
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'articles-carousel-card-image';
      } else {
        div.className = 'articles-carousel-card-body';
      }
      li.append(div);
    }
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}

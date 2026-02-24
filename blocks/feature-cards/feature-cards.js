export default function decorate(block) {
  /* Apply dark background to section wrapper */
  const section = block.closest('.section');
  if (section) section.classList.add('feature-cards-wrapper');

  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture, img')) {
        div.className = 'feature-cards-icon';
      } else {
        div.className = 'feature-cards-body';
      }
    });
    ul.append(li);
  });
  block.replaceChildren(ul);
}

export default function decorate(block) {
  /* create ul > li structure from block rows */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'highlights-cards-card-image';
      } else {
        div.className = 'highlights-cards-card-body';
      }
    });
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = img.closest('picture');
    const pic = document.createElement('picture');
    pic.append(img.cloneNode(true));
    optimizedPic.replaceWith(pic);
    img.loading = 'lazy';
  });

  block.textContent = '';
  block.append(ul);
}

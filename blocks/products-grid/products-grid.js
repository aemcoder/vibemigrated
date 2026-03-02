export default function decorate(block) {
  /* create a <ul> list from the block rows */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'products-grid-card-image';
      } else {
        div.className = 'products-grid-card-body';
      }
    });
    ul.append(li);
  });

  // Make entire card clickable by wrapping in the link if one exists
  ul.querySelectorAll('li').forEach((li) => {
    const link = li.querySelector('a');
    if (link) {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.className = 'products-grid-card-link';
      while (li.firstChild) anchor.append(li.firstChild);
      li.append(anchor);
    }
  });

  block.textContent = '';
  block.append(ul);
}

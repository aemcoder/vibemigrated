export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'article-cards-card-image';
      } else {
        div.className = 'article-cards-card-body';
        const p = div.querySelector('p');
        if (p) {
          const parts = p.textContent.split('|').map((s) => s.trim());
          if (parts.length === 2) {
            const meta = document.createElement('div');
            meta.className = 'article-cards-card-meta';
            const tag = document.createElement('span');
            tag.className = 'article-cards-tag';
            tag.textContent = parts[0];
            const date = document.createElement('span');
            date.className = 'article-cards-date';
            date.textContent = parts[1];
            meta.append(tag, date);
            p.replaceWith(meta);
          }
        }
      }
    });
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}

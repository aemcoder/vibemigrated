export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row, index) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-card-image';
      } else if (div.children.length === 0 && !div.textContent.trim()) {
        div.remove();
      } else {
        div.className = 'cards-card-body';
      }
    });

    /* Mark first card as featured (large left column) */
    if (index === 0) li.classList.add('cards-card-featured');

    /* Detect section labels: first <p> with <strong> but no link */
    const firstP = li.querySelector('.cards-card-body > p:first-child');
    if (firstP) {
      const strong = firstP.querySelector('strong');
      if (strong && !strong.querySelector('a')) {
        firstP.classList.add('cards-card-label');
      }
    }

    /* Detect CTA row: no image present */
    if (!li.querySelector('.cards-card-image')) {
      li.classList.add('cards-card-cta');
    }

    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}

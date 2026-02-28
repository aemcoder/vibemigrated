export default function decorate(block) {
  /* convert block rows into a card list */
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    const columns = [...row.children];

    // First column: image
    if (columns[0]) {
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'article-cards-card-image';
      imageWrapper.innerHTML = columns[0].innerHTML;
      li.append(imageWrapper);
    }

    // Second column: metadata + heading
    if (columns[1]) {
      const bodyWrapper = document.createElement('div');
      bodyWrapper.className = 'article-cards-card-body';

      const children = [...columns[1].children];
      children.forEach((child) => {
        if (child.tagName === 'P' && child.textContent.includes('|')) {
          // Split "Tag | Date" into tag badge + date span
          const metaDiv = document.createElement('div');
          metaDiv.className = 'article-cards-card-meta';

          const parts = child.textContent.split('|').map((s) => s.trim());
          const tag = document.createElement('span');
          tag.className = 'article-cards-tag';
          tag.textContent = parts[0];

          const date = document.createElement('span');
          date.className = 'article-cards-date';
          date.textContent = parts[1] || '';

          metaDiv.append(tag, date);
          bodyWrapper.append(metaDiv);
        } else {
          bodyWrapper.append(child.cloneNode(true));
        }
      });

      li.append(bodyWrapper);
    }

    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}

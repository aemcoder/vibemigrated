export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'articles-grid-card-image';
      } else {
        div.className = 'articles-grid-card-body';
      }
    });
    ul.append(li);
  });

  // Unwrap pictures from extraneous wrappers
  ul.querySelectorAll('picture > img').forEach((img) => {
    img.closest('picture').replaceWith(img);
  });

  // Separate tag and date from the meta paragraph
  ul.querySelectorAll('.articles-grid-card-body').forEach((body) => {
    const metaP = body.querySelector('p');
    if (metaP) {
      const strong = metaP.querySelector('strong');
      if (strong) {
        const metaDiv = document.createElement('div');
        metaDiv.className = 'articles-grid-card-meta';

        const tagSpan = document.createElement('span');
        tagSpan.className = 'articles-grid-tag';
        tagSpan.textContent = strong.textContent;

        const dateSpan = document.createElement('span');
        dateSpan.className = 'articles-grid-date';
        // Get date text (text after the strong tag)
        const dateText = metaP.textContent.replace(strong.textContent, '').trim();
        dateSpan.textContent = dateText;

        metaDiv.append(tagSpan, dateSpan);
        metaP.replaceWith(metaDiv);
      }
    }
  });

  block.textContent = '';
  block.append(ul);
}

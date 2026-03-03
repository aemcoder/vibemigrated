import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'articles-carousel-card-image';
      } else {
        div.className = 'articles-carousel-card-body';
        // Wrap first two <p> elements as meta (tag + date)
        const paragraphs = div.querySelectorAll('p');
        if (paragraphs.length >= 2) {
          const meta = document.createElement('div');
          meta.className = 'articles-carousel-card-meta';
          const tag = paragraphs[0];
          const date = paragraphs[1];
          tag.className = 'articles-carousel-tag';
          date.className = 'articles-carousel-date';
          meta.append(tag, date);
          div.prepend(meta);
        }
      }
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    img.closest('picture').replaceWith(
      createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]),
    );
  });
  block.replaceChildren(ul);
}

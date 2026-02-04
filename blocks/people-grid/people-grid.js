import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');

    // Check if first cell contains a link - make entire card clickable
    const firstCell = row.children[0];
    const link = firstCell?.querySelector('a');
    const href = link?.href;

    while (row.firstElementChild) li.append(row.firstElementChild);

    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'people-grid-card-image';
      } else {
        div.className = 'people-grid-card-body';
      }
    });

    // Wrap entire card in link if href was found
    if (href) {
      const wrapper = document.createElement('a');
      wrapper.href = href;
      wrapper.className = 'people-grid-card-link';
      while (li.firstChild) wrapper.append(li.firstChild);
      li.append(wrapper);

      // Remove original link text, keep just the name
      const bodyLinks = wrapper.querySelectorAll('.people-grid-card-body a');
      bodyLinks.forEach((a) => {
        const text = a.textContent;
        const span = document.createElement('span');
        span.textContent = text;
        a.replaceWith(span);
      });
    }

    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    img.closest('picture').replaceWith(
      createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]),
    );
  });

  block.replaceChildren(ul);
}

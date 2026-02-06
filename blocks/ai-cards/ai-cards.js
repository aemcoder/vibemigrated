import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row, index) => {
    const li = document.createElement('li');
    // First card is the header card (no image, no CTA)
    if (index === 0) {
      li.classList.add('ai-cards-header');
    }
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'ai-cards-card-image';
      } else {
        div.className = 'ai-cards-card-body';
      }
    });

    // Transform links into circular arrow buttons
    li.querySelectorAll('a').forEach((link) => {
      link.classList.add('ai-cards-cta');
      const arrowSpan = document.createElement('span');
      arrowSpan.className = 'ai-cards-cta-arrow';
      arrowSpan.setAttribute('aria-hidden', 'true');
      link.textContent = '';
      link.appendChild(arrowSpan);
    });

    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    img.closest('picture').replaceWith(optimized);
  });

  block.replaceChildren(ul);
}

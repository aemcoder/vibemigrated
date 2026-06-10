import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Offers block
 * Each row: image | tag | title | link-text | link-url
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const cols = [...row.children];
    const li = document.createElement('li');

    // Background image
    const pic = cols[0] && cols[0].querySelector('picture');
    if (pic) {
      pic.querySelectorAll('img').forEach((img) => {
        const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
        pic.replaceWith(optimized);
        li.append(optimized);
      });
    }

    // Content overlay
    const content = document.createElement('div');
    content.className = 'offer-content';

    // Tag
    if (cols[1] && cols[1].textContent.trim()) {
      const tag = document.createElement('span');
      tag.className = 'offer-tag';
      tag.textContent = cols[1].textContent.trim();
      content.append(tag);
    }

    // Title
    if (cols[2]) {
      const h3 = document.createElement('h3');
      h3.textContent = cols[2].textContent.trim();
      content.append(h3);
    }

    // Link
    const linkText = cols[3] ? cols[3].textContent.trim() : 'View offer';
    const link = document.createElement('span');
    link.className = 'offer-link';
    link.textContent = `${linkText} →`;
    content.append(link);

    li.append(content);
    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}

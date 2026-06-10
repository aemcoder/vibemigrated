import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Equipment Cards block – each row becomes a card.
 * Row cells: image | badge | title | hours | location | price
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const cols = [...row.children];
    const li = document.createElement('li');

    // Image
    const imgWrap = document.createElement('div');
    imgWrap.className = 'card-image';
    const pic = cols[0] && cols[0].querySelector('picture');
    if (pic) {
      pic.querySelectorAll('img').forEach((img) => {
        const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
        pic.replaceWith(optimized);
        imgWrap.append(optimized);
      });
    }

    // Badge
    if (cols[1] && cols[1].textContent.trim()) {
      const badge = document.createElement('span');
      badge.className = 'card-badge';
      badge.textContent = cols[1].textContent.trim();
      imgWrap.append(badge);
    }
    li.append(imgWrap);

    // Body
    const body = document.createElement('div');
    body.className = 'card-body';

    // Title
    if (cols[2]) {
      const h3 = document.createElement('h3');
      h3.textContent = cols[2].textContent.trim();
      body.append(h3);
    }

    // Specs (hours + location)
    const specs = document.createElement('div');
    specs.className = 'card-specs';
    if (cols[3] && cols[3].textContent.trim()) {
      const hrs = document.createElement('span');
      hrs.textContent = `${cols[3].textContent.trim()} hrs`;
      specs.append(hrs);
    }
    if (cols[4] && cols[4].textContent.trim()) {
      const loc = document.createElement('span');
      loc.textContent = cols[4].textContent.trim();
      specs.append(loc);
    }
    body.append(specs);

    // Foot (price)
    const foot = document.createElement('div');
    foot.className = 'card-foot';
    if (cols[5] && cols[5].textContent.trim()) {
      const price = document.createElement('div');
      price.className = 'card-price';
      price.innerHTML = `${cols[5].textContent.trim()}<small>Or finance available</small>`;
      foot.append(price);
    }
    const view = document.createElement('span');
    view.className = 'card-view';
    view.textContent = 'Details →';
    foot.append(view);
    body.append(foot);

    li.append(body);
    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row, index) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'networking-cards-card-image';
      } else {
        div.className = 'networking-cards-card-body';
      }
    });
    // First card is the featured/hero card
    if (index === 0) {
      li.classList.add('networking-cards-featured');
    }
    ul.append(li);
  });

  // Convert plain links to arrow CTA buttons
  ul.querySelectorAll('a').forEach((a) => {
    a.classList.add('networking-cards-cta');
    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'networking-cards-arrow';
    arrowSpan.setAttribute('aria-hidden', 'true');
    arrowSpan.textContent = '\u2192';
    a.textContent = '';
    a.append(arrowSpan);
    if (!a.getAttribute('aria-label')) {
      a.setAttribute('aria-label', 'Learn more');
    }
  });

  // Hide image containers (source has images with height:0)
  ul.querySelectorAll('.networking-cards-card-image').forEach((div) => {
    div.style.display = 'none';
  });

  block.replaceChildren(ul);
}

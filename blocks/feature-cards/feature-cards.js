export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      div.className = 'feature-cards-card-body';
      // Find icon image and wrap it
      const iconImg = div.querySelector('p > img');
      if (iconImg) {
        const iconWrapper = document.createElement('div');
        iconWrapper.className = 'feature-cards-icon';
        iconWrapper.append(iconImg);
        const iconP = div.querySelector('p:empty');
        if (iconP) iconP.remove();
        div.prepend(iconWrapper);
      }
    });
    ul.append(li);
  });
  block.replaceChildren(ul);
}

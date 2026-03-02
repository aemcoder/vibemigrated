export default function decorate(block) {
  const rows = [...block.children];
  const ul = document.createElement('ul');

  rows.forEach((row, index) => {
    const li = document.createElement('li');
    li.classList.add('cards-grid-card', `cards-grid-card-${index + 1}`);

    const cols = [...row.children];
    const imageCol = cols[0];
    const bodyCol = cols[1];

    // Handle image column
    const picture = imageCol?.querySelector('picture');
    if (picture) {
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'cards-grid-card-image';
      imageWrapper.append(picture);
      li.append(imageWrapper);
    } else {
      li.classList.add('cards-grid-card-no-image');
    }

    // Handle body column
    if (bodyCol) {
      bodyCol.className = 'cards-grid-card-body';
      li.append(bodyCol);
    }

    ul.append(li);
  });

  block.textContent = '';
  block.append(ul);
}

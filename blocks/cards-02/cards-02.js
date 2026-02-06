/**
 * Cards-02 Block
 * Migrated from breathe-app.com rhythm grid
 * Displays a 2x2 grid of cards with images, headings, and descriptions
 */
export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    const divs = [...row.children];

    divs.forEach((div, index) => {
      // First div is always the image/placeholder area
      if (index === 0) {
        div.className = 'cards-card-image';
      } else {
        div.className = 'cards-card-body';
      }
      li.append(div);
    });

    ul.append(li);
  });

  // Clear block and add the list
  block.textContent = '';
  block.append(ul);
}

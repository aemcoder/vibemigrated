export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cols = [...row.children];
    const cardType = row.dataset.cardType || 'default';

    row.classList.add('grid-card');
    row.classList.add(`grid-card-${cardType}`);

    cols.forEach((col, index) => {
      col.classList.add('grid-card-content');

      // Handle images
      const img = col.querySelector('img');
      if (img) {
        const picture = img.closest('picture') || img.parentElement;
        picture.classList.add('grid-card-image');
      }

      // Handle headings
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        heading.classList.add('grid-card-heading');
      }

      // Handle paragraphs
      const paragraphs = col.querySelectorAll('p');
      paragraphs.forEach((p) => {
        if (p.classList.contains('quote')) {
          p.classList.add('grid-card-quote');
        } else if (p.classList.contains('cite')) {
          p.classList.add('grid-card-cite');
        } else if (p.classList.contains('stat-number')) {
          p.classList.add('grid-card-stat');
        } else {
          p.classList.add('grid-card-text');
        }
      });

      // Handle links/buttons
      const links = col.querySelectorAll('a');
      links.forEach((link) => {
        if (link.closest('p.button-container')) {
          link.classList.add('grid-card-button');
        } else {
          link.classList.add('grid-card-link');
        }
      });
    });
  });
}

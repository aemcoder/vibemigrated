export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card) => {
    const cols = [...card.children];
    const imageCol = cols[0];
    const contentCol = cols[1];

    card.classList.add('article-card');

    if (imageCol) {
      imageCol.classList.add('article-card-image');
    }

    if (contentCol) {
      contentCol.classList.add('article-card-body');

      const paragraphs = [...contentCol.querySelectorAll('p')];
      const heading = contentCol.querySelector('h3');

      if (paragraphs.length >= 2) {
        const meta = document.createElement('div');
        meta.classList.add('article-card-meta');

        paragraphs[0].classList.add('article-card-tag');
        paragraphs[1].classList.add('article-card-date');

        meta.appendChild(paragraphs[0]);
        meta.appendChild(paragraphs[1]);

        contentCol.insertBefore(meta, contentCol.firstChild);
        if (heading) {
          contentCol.appendChild(heading);
        }
      }
    }
  });
}

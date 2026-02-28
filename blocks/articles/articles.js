export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    row.classList.add('articles-card');

    const cols = [...row.children];
    const imageCol = cols[0];
    const contentCol = cols[1];

    if (imageCol) {
      imageCol.classList.add('articles-card-image');
      const img = imageCol.querySelector('img');
      if (img) {
        img.classList.add('cover-image');
      }
    }

    if (contentCol) {
      contentCol.classList.add('articles-card-body');

      // Find the paragraph with tag and date spans
      const metaP = contentCol.querySelector('p');
      if (metaP) {
        metaP.classList.add('articles-card-meta');
        const spans = metaP.querySelectorAll('span');
        if (spans.length >= 1) {
          spans[0].classList.add('articles-tag');
        }
        if (spans.length >= 2) {
          spans[1].classList.add('articles-date');
        }
      }

      // Style the heading
      const heading = contentCol.querySelector('h3, h2, h4');
      if (heading) {
        heading.classList.add('articles-card-title');
      }
    }
  });
}

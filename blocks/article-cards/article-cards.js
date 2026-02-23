export default function decorate(block) {
  const cards = [...block.children];

  cards.forEach((card) => {
    // Each card row has [image-col, content-col]
    const cols = [...card.children];
    if (cols.length < 2) return;

    const imageCol = cols[0];
    const contentCol = cols[1];

    // Wrap the card content in an anchor-like card structure
    card.classList.add('article-card');

    // Handle image column
    imageCol.classList.add('article-card-image');

    // Handle content column
    contentCol.classList.add('article-card-body');

    // Find paragraphs in content column - first p is the tag, second p is the date
    const paragraphs = contentCol.querySelectorAll('p');
    const heading = contentCol.querySelector('h2');

    if (paragraphs.length >= 2) {
      // Create meta wrapper for tag + date
      const meta = document.createElement('div');
      meta.classList.add('article-card-meta');

      const tag = paragraphs[0];
      tag.classList.add('article-card-tag');

      const date = paragraphs[1];
      date.classList.add('article-card-date');

      meta.appendChild(tag);
      meta.appendChild(date);

      // Insert meta before heading
      if (heading) {
        contentCol.insertBefore(meta, heading);
      } else {
        contentCol.prepend(meta);
      }
    }
  });
}

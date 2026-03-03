export default function decorate(block) {
  const cards = [...block.children];
  cards.forEach((card) => {
    // Each card row has 2 columns: [image | text content]
    const cols = [...card.children];
    if (cols.length < 2) return;

    const imageCol = cols[0];
    const textCol = cols[1];

    // Set up card structure
    card.classList.add('articles-list-card');
    imageCol.classList.add('articles-list-card-image');
    textCol.classList.add('articles-list-card-body');

    // Find heading and paragraphs in text column
    const heading = textCol.querySelector('h2, h3');
    const paragraphs = [...textCol.querySelectorAll('p')];

    // Create metadata container for tag + date
    if (paragraphs.length >= 2) {
      const meta = document.createElement('div');
      meta.classList.add('articles-list-card-meta');

      // First paragraph is the tag/category
      const tagP = paragraphs[0];
      tagP.classList.add('articles-list-tag');
      meta.appendChild(tagP);

      // Second paragraph is the date
      const dateP = paragraphs[1];
      dateP.classList.add('articles-list-date');
      meta.appendChild(dateP);

      // Insert meta before heading
      if (heading) {
        textCol.insertBefore(meta, heading);
      } else {
        textCol.appendChild(meta);
      }
    }

    // Make entire card clickable if there's a link in the content
    const link = textCol.querySelector('a');
    if (link) {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.classList.add('articles-list-card-link');
      anchor.setAttribute('aria-label', heading ? heading.textContent : '');

      // Move all card contents into the anchor
      while (card.firstChild) {
        anchor.appendChild(card.firstChild);
      }
      card.appendChild(anchor);
    }
  });
}

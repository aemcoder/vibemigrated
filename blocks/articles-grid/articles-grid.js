export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('articles-grid-card');

    // First column: image wrapper
    const imageCol = row.children[0];
    if (imageCol) {
      imageCol.classList.add('articles-grid-card-image');
    }

    // Second column: body content
    const contentCol = row.children[1];
    if (contentCol) {
      contentCol.classList.add('articles-grid-card-body');

      const paragraphs = contentCol.querySelectorAll('p');
      const heading = contentCol.querySelector('h3');

      // Create meta wrapper for tag + date
      if (paragraphs.length >= 2) {
        const meta = document.createElement('div');
        meta.className = 'articles-grid-card-meta';

        const tag = document.createElement('span');
        tag.className = 'articles-grid-tag';
        tag.textContent = paragraphs[0].textContent;

        const date = document.createElement('span');
        date.className = 'articles-grid-date';
        date.textContent = paragraphs[1].textContent;

        meta.appendChild(tag);
        meta.appendChild(date);

        // Remove original paragraphs
        paragraphs[0].remove();
        paragraphs[1].remove();

        // Insert meta before heading
        if (heading) {
          contentCol.insertBefore(meta, heading);
        } else {
          contentCol.appendChild(meta);
        }
      }
    }
  });
}

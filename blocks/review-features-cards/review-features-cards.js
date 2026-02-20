export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('review-features-cards-row');

    // Alternate layout: first row text-left, second row text-right
    if (index % 2 === 0) {
      row.classList.add('text-left');
    } else {
      row.classList.add('text-right');
    }

    const columns = [...row.children];
    columns.forEach((col) => {
      // Detect if this column has images (media column) or text (content column)
      const hasImages = col.querySelector('picture');
      const hasHeading = col.querySelector('h2, h3');

      if (hasImages && !hasHeading) {
        col.classList.add('media-column');
        // Wrap images for overlapping effect
        const pictures = [...col.querySelectorAll('picture')];
        if (pictures.length >= 2) {
          pictures[0].classList.add('media-bg');
          pictures[1].classList.add('media-fg');
        }
      } else {
        col.classList.add('content-column');

        // Style the eyebrow (em inside first p)
        const firstP = col.querySelector('p');
        if (firstP) {
          const em = firstP.querySelector('em');
          if (em) {
            firstP.classList.add('eyebrow');
          }
        }

        // Style tout groups (h3 + p pairs)
        const h3s = [...col.querySelectorAll('h3')];
        h3s.forEach((h3) => {
          h3.classList.add('tout-heading');
          const nextEl = h3.nextElementSibling;
          if (nextEl && nextEl.tagName === 'P' && !nextEl.classList.contains('button-container')) {
            nextEl.classList.add('tout-body');
          }
        });

        // Style CTA buttons
        const links = col.querySelectorAll('a');
        links.forEach((link) => {
          const parentP = link.closest('p');
          if (parentP) {
            parentP.classList.add('cta-container');
            link.classList.add('cta-button');
          }
        });
      }
    });
  });
}

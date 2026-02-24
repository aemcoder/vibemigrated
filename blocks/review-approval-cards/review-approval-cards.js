export default function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row, index) => {
    row.classList.add('rac-row');
    // First row is text-left (eyebrow + heading + touts | images)
    // Second row is text-right (images | touts)
    if (index === 0) {
      row.classList.add('rac-row-text-left');
    } else {
      row.classList.add('rac-row-text-right');
    }

    const cols = [...row.children];
    cols.forEach((col) => {
      // Detect image column: contains a picture element
      const hasPicture = col.querySelector('picture');
      if (hasPicture) {
        col.classList.add('rac-col-media');
        // Wrap images for overlapping layout
        const pictures = col.querySelectorAll('picture');
        if (pictures.length >= 2) {
          pictures[0].parentElement.classList.add('rac-media-bg');
          pictures[1].parentElement.classList.add('rac-media-fg');
        } else if (pictures.length === 1) {
          pictures[0].parentElement.classList.add('rac-media-bg');
        }
      } else {
        col.classList.add('rac-col-text');

        // Style eyebrow (em inside first p)
        const firstEm = col.querySelector('p > em');
        if (firstEm) {
          firstEm.parentElement.classList.add('rac-eyebrow');
        }

        // Style h3 + p groups as touts
        const h3s = col.querySelectorAll('h3');
        h3s.forEach((h3) => {
          h3.classList.add('rac-tout-title');
          // The next sibling p is the tout description
          let next = h3.nextElementSibling;
          while (next && next.tagName === 'P' && !next.querySelector('a.button') && !next.classList.contains('button-wrapper')) {
            next.classList.add('rac-tout-desc');
            next = next.nextElementSibling;
          }
        });

        // Style CTA button wrapper
        const buttonWrappers = col.querySelectorAll('p.button-wrapper, p > a.button');
        buttonWrappers.forEach((bw) => {
          const wrapper = bw.closest('p') || bw;
          wrapper.classList.add('rac-cta');
        });
      }
    });
  });
}
